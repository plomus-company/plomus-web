#!/usr/bin/env python3
"""Combine the AMI rerun (timing JSON + WER JSONL) into results.csv and
summary.txt, next to the published Earnings-21 numbers.
Usage: python ami_summarize.py WORK_DIR OUT_DIR
  WORK_DIR: out_<set>/<model>.json and wer_<set>.jsonl from run_ami.sh
  OUT_DIR : where results.csv and summary.txt go
Published Earnings-21 numbers are read from ../earnings21-results.csv
(the 2026-10-27 run on the 4-vCPU Xeon VM)."""
import csv, json, os, sys
work, out = sys.argv[1:3]
here = os.path.dirname(os.path.abspath(__file__))
SETS = ["es2004a", "is1009a", "cumulus"]
MODELS = ["parakeet-tdt-0.6b-v2", "whisper-small.en", "whisper-base.en",
          "moonshine-base", "whisper-tiny.en", "moonshine-tiny"]

rows = []
for s in SETS:
    for line in open(os.path.join(work, f"wer_{s}.jsonl")):
        w = json.loads(line); m = w["file"][:-4]
        t = json.load(open(os.path.join(work, f"out_{s}", f"{m}.json")))
        rows.append(dict(set=s, model=m, audio_min=round(t["audio_seconds"] / 60, 2),
            wer_norm=w["wer_norm"], wer_basic=w["wer_basic"], ref_words=w["ref_words"],
            errors=w["substitutions"] + w["deletions"] + w["insertions"],
            sub=w["substitutions"], dele=w["deletions"], ins=w["insertions"],
            nonspeech_tags=w["nonspeech_tags"], load_s=t["load_seconds"],
            transcribe_s=round(t["vad_seconds"] + t["asr_seconds"], 1), rtf=t["rtf"],
            min_per_audio_hour=round(t["rtf"] * 60, 1), threads=t["threads"],
            segments=t["segments"],
            peak_rss_mb=t.get("peak_rss_mb_upper_bound") if t.get("peak_rss_grew") else ""))
with open(os.path.join(out, "results.csv"), "w", newline="") as f:
    wr = csv.DictWriter(f, fieldnames=list(rows[0])); wr.writeheader(); wr.writerows(rows)

pub = list(csv.DictReader(open(os.path.join(here, "..", "earnings21-results.csv"))))
def pooled(rs):
    err = sum(int(r["errors"]) for r in rs); ref = sum(int(r["ref_words"]) for r in rs)
    sec = sum(float(r["transcribe_s"]) for r in rs); aud = sum(float(r["audio_min"]) for r in rs) * 60
    return err, ref, 100 * err / ref, 60 * sec / aud

lines = []
P = lambda s="": lines.append(s)
ami, e21 = {}, {}
for m in MODELS:
    ami[m] = pooled([r for r in rows if r["model"] == m and r["set"] in ("es2004a", "is1009a")])
    e21[m] = pooled([r for r in pub if r["model"] == m and r["set"] in ("cumulus", "zagg")])
rank = lambda d: {m: i + 1 for i, m in enumerate(sorted(d, key=lambda k: d[k][2]))}
ra, re_ = rank(ami), rank(e21)
P("AMI meetings (ES2004a + IS1009a, headset mix), pooled WER = total errors / total reference words")
P(f"{'model':22s} {'ES2004a':>8s} {'IS1009a':>8s} {'AMI both':>9s} {'rank':>4s} | {'E21 both':>8s} {'rank':>4s} | min/audio-h AMI (this PC)")
for m in sorted(MODELS, key=lambda k: ami[k][2]):
    a = {r["set"]: r for r in rows if r["model"] == m}
    P(f"{m:22s} {a['es2004a']['wer_norm']:7.2f}% {a['is1009a']['wer_norm']:7.2f}% "
      f"{ami[m][2]:8.2f}% {ra[m]:4d} | {e21[m][2]:7.2f}% {re_[m]:4d} | {ami[m][3]:5.1f}"
      f"   ({ami[m][0]}/{ami[m][1]})")
P()
P("Same-machine check: Earnings-21 Cumulus call rerun on this PC vs published 2026-10-27 run")
P(f"{'model':22s} {'WER now':>8s} {'WER pub':>8s} | {'min/h now':>9s} {'min/h pub':>9s} {'pub/now':>7s} {'time now vs pub (RTF)':>22s}")
for m in MODELS:
    n = next(r for r in rows if r["model"] == m and r["set"] == "cumulus")
    p = next(r for r in pub if r["model"] == m and r["set"] == "cumulus")
    P(f"{m:22s} {n['wer_norm']:7.2f}% {float(p['wer_norm']):7.2f}% | "
      f"{n['min_per_audio_hour']:9.1f} {float(p['min_per_audio_hour']):9.1f} "
      f"{float(p['min_per_audio_hour']) / n['min_per_audio_hour']:7.2f} "
      f"{100 * (n['rtf'] / float(p['rtf']) - 1):+21.1f}%")
P()
P("Estimated min per audio hour on the published 4-vCPU Xeon = AMI min/h on this PC x (Cumulus pub/now ratio of the same model)")
for m in sorted(MODELS, key=lambda k: ami[k][2]):
    n = next(r for r in rows if r["model"] == m and r["set"] == "cumulus")
    p = next(r for r in pub if r["model"] == m and r["set"] == "cumulus")
    P(f"{m:22s} {ami[m][3] * float(p['min_per_audio_hour']) / n['min_per_audio_hour']:5.1f}")
open(os.path.join(out, "summary.txt"), "w").write("\n".join(lines) + "\n")
print("\n".join(lines))
