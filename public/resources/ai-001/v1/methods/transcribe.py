#!/usr/bin/env python3
"""Transcribe a 16 kHz mono WAV with a sherpa-onnx offline model + Silero VAD.

Writes <out>/<name>.txt (plain transcript), <out>/<name>.srt (subtitles) and
<out>/<name>.json (timing). Used for Creator Utility Hub posts AI-001 / AI-002.

Usage:
  python transcribe.py MODEL_NAME MODELS_DIR AUDIO.wav OUT_DIR [--threads 4]
MODEL_NAME: whisper-tiny.en | whisper-base.en | whisper-small.en |
            whisper-tiny.en-fp32 | whisper-base.en-fp32 |
            moonshine-tiny | moonshine-base | parakeet-tdt-0.6b-v2
"""
import argparse, json, os, platform, time, textwrap
import soundfile as sf
import sherpa_onnx as so


def make_recognizer(name, mdir, threads):
    if name.startswith("whisper-"):
        size = name.split("-")[1]            # tiny.en / base.en / small.en
        fp32 = name.endswith("-fp32")
        d = os.path.join(mdir, f"sherpa-onnx-whisper-{size}")
        q = "" if fp32 else ".int8"
        return so.OfflineRecognizer.from_whisper(
            encoder=f"{d}/{size}-encoder{q}.onnx",
            decoder=f"{d}/{size}-decoder{q}.onnx",
            tokens=f"{d}/{size}-tokens.txt",
            language="en", task="transcribe", num_threads=threads)
    if name.startswith("moonshine-"):
        size = name.split("-")[1]
        d = os.path.join(mdir, f"sherpa-onnx-moonshine-{size}-en-int8")
        return so.OfflineRecognizer.from_moonshine(
            preprocessor=f"{d}/preprocess.onnx",
            encoder=f"{d}/encode.int8.onnx",
            uncached_decoder=f"{d}/uncached_decode.int8.onnx",
            cached_decoder=f"{d}/cached_decode.int8.onnx",
            tokens=f"{d}/tokens.txt", num_threads=threads)
    if name == "parakeet-tdt-0.6b-v2":
        d = os.path.join(mdir, "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8")
        return so.OfflineRecognizer.from_transducer(
            encoder=f"{d}/encoder.int8.onnx", decoder=f"{d}/decoder.int8.onnx",
            joiner=f"{d}/joiner.int8.onnx", tokens=f"{d}/tokens.txt",
            num_threads=threads, model_type="nemo_transducer")
    raise SystemExit(f"unknown model {name}")


def srt_time(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def split_cues(start, end, text, max_chars=84, line_len=42):
    """Split one speech segment into subtitle cues of at most 2 lines of
    <= line_len characters. Words are spread evenly over the fewest cues that
    fit; cue times are proportional to character count (an approximation:
    the models used here do not return word timestamps through this script)."""
    words = text.split()
    if not words:
        return []
    n = max(1, -(-len(text) // max_chars))
    while True:
        target, chunks, cur = len(text) / n, [], ""
        for w in words:
            if cur and len(cur) + 1 + len(w) > target and len(chunks) < n - 1:
                chunks.append(cur); cur = w
            else:
                cur = f"{cur} {w}".strip()
        chunks.append(cur)
        wrapped = [textwrap.wrap(c, line_len) for c in chunks]
        if all(len(wl) <= 2 for wl in wrapped):
            break
        n += 1
    total = sum(len(c) for c in chunks) or 1
    cues, t = [], start
    for c, wl in zip(chunks, wrapped):
        dur = (end - start) * len(c) / total
        cues.append([t, t + dur, "\n".join(wl)])
        t += dur
    return cues


def extend_cues(cues, audio_end, linger=0.6, gap=0.05):
    """Let each cue stay on screen up to `linger` s longer, without touching
    the next cue (improves reading speed on fast speech)."""
    for a, b in zip(cues, cues[1:]):
        a[1] = max(a[1], min(a[1] + linger, b[0] - gap))
    if cues:
        cues[-1][1] = min(cues[-1][1] + linger, audio_end)
    return cues


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("model"); ap.add_argument("models_dir")
    ap.add_argument("audio"); ap.add_argument("out_dir")
    ap.add_argument("--threads", type=int, default=4)
    ap.add_argument("--max-speech", type=float, default=10.0,
                    help="max VAD segment length in seconds (Whisper limit is 30)")
    a = ap.parse_args()
    os.makedirs(a.out_dir, exist_ok=True)

    t0 = time.perf_counter()
    rec = make_recognizer(a.model, a.models_dir, a.threads)
    load_s = time.perf_counter() - t0

    samples, sr = sf.read(a.audio, dtype="float32")
    assert sr == 16000 and samples.ndim == 1, "need 16 kHz mono WAV"
    audio_s = len(samples) / sr

    cfg = so.VadModelConfig()
    cfg.silero_vad.model = os.path.join(a.models_dir, "silero_vad.onnx")
    cfg.silero_vad.threshold = 0.5
    cfg.silero_vad.min_silence_duration = 0.25
    cfg.silero_vad.min_speech_duration = 0.25
    cfg.silero_vad.max_speech_duration = a.max_speech
    cfg.sample_rate = sr
    window = cfg.silero_vad.window_size
    vad = so.VoiceActivityDetector(cfg, buffer_size_in_seconds=audio_s + 60)

    t1 = time.perf_counter()
    segs = []
    def drain():
        while not vad.empty():
            segs.append((vad.front.start / sr, list(vad.front.samples)))
            vad.pop()
    for i in range(0, len(samples), window):
        vad.accept_waveform(samples[i:i + window]); drain()
    vad.flush(); drain()
    vad_s = time.perf_counter() - t1

    t2 = time.perf_counter()
    results = []
    for start, seg in segs:
        st = rec.create_stream(); st.accept_waveform(sr, seg)
        rec.decode_stream(st)
        results.append((start, start + len(seg) / sr, st.result.text.strip()))
    asr_s = time.perf_counter() - t2

    text = " ".join(t for _, _, t in results if t)
    with open(os.path.join(a.out_dir, f"{a.model}.txt"), "w") as f:
        f.write(text + "\n")
    cues = extend_cues([c for s, e, t in results for c in split_cues(s, e, t)], audio_s)
    n = len(cues)
    with open(os.path.join(a.out_dir, f"{a.model}.srt"), "w", encoding="utf-8") as f:
        for i, (cs, ce, ct) in enumerate(cues, 1):
            f.write(f"{i}\n{srt_time(cs)} --> {srt_time(ce)}\n{ct}\n\n")
    info = dict(model=a.model, audio=os.path.basename(a.audio), audio_seconds=round(audio_s, 2),
                threads=a.threads, load_seconds=round(load_s, 2), vad_seconds=round(vad_s, 2),
                asr_seconds=round(asr_s, 2), total_seconds=round(load_s + vad_s + asr_s, 2),
                rtf=round((vad_s + asr_s) / audio_s, 4), segments=len(segs), srt_cues=n,
                sherpa_onnx=so.__version__, python=platform.python_version())
    with open(os.path.join(a.out_dir, f"{a.model}.json"), "w") as f:
        json.dump(info, f, indent=1)
    print(json.dumps(info))


if __name__ == "__main__":
    main()
