#!/usr/bin/env python3
"""Combine timing JSON + WER JSONL into results.csv (one row per model/file)
and a pooled row per model across the two Earnings-21 calls.
Usage: python summarize.py RESULTS_DIR  (expects out_<set>/ and wer_<set>.jsonl)"""
import csv, glob, json, os, sys
root = sys.argv[1]
rows = []
for wer_file in sorted(glob.glob(os.path.join(root, "wer_*.jsonl"))):
    sset = os.path.basename(wer_file)[4:-6]
    for line in open(wer_file):
        w = json.loads(line); m = w["file"][:-4]
        t = json.load(open(os.path.join(root, f"out_{sset}", f"{m}.json")))
        rows.append(dict(set=sset, model=m, audio_min=round(t["audio_seconds"] / 60, 2),
            wer_norm=w["wer_norm"], wer_basic=w["wer_basic"], ref_words=w["ref_words"],
            errors=w["substitutions"] + w["deletions"] + w["insertions"],
            sub=w["substitutions"], dele=w["deletions"], ins=w["insertions"],
            nonspeech_tags=w["nonspeech_tags"], load_s=t["load_seconds"],
            transcribe_s=round(t["vad_seconds"] + t["asr_seconds"], 1), rtf=t["rtf"],
            min_per_audio_hour=round(t["rtf"] * 60, 1),
            peak_rss_mb=t.get("peak_rss_mb_upper_bound") if t.get("peak_rss_grew") else ""))
with open(os.path.join(root, "results.csv"), "w", newline="") as f:
    wr = csv.DictWriter(f, fieldnames=list(rows[0])); wr.writeheader(); wr.writerows(rows)
print("pooled over earnings21 calls (cumulus + zagg):")
for m in sorted({r["model"] for r in rows if r["set"] == "zagg"}):
    rs = [r for r in rows if r["model"] == m and r["set"] in ("cumulus", "zagg")]
    err = sum(r["errors"] for r in rs); ref = sum(r["ref_words"] for r in rs)
    sec = sum(r["transcribe_s"] for r in rs); aud = sum(r["audio_min"] for r in rs) * 60
    print(f"{m:24s} WER {100*err/ref:5.2f}%  ({err}/{ref})  min per audio hour {60*sec/aud:5.1f}")
