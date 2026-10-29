#!/usr/bin/env python3
"""Verify package hashes and recalculate pooled WER from recorded error counts.
This does not rerun speech recognition or independently rescore the transcripts.
"""
import csv, hashlib, json
from pathlib import Path
root = Path(__file__).resolve().parent
manifest = json.loads((root / "manifest.json").read_text())
for name, expected in manifest["files"].items():
    assert hashlib.sha256((root / name).read_bytes()).hexdigest() == expected, name
for name in ("earnings21", "ami"):
    with (root / (name + "-results.csv")).open(newline="") as f:
        rows = list(csv.DictReader(f))
    for expected in manifest["pooled"][name]:
        subset = [r for r in rows if r["model"] == expected["model"]]
        assert len(subset) == 2
        for r in subset:
            assert int(r["errors"]) == sum(int(r[k]) for k in ("sub", "dele", "ins"))
            assert round(100 * int(r["errors"]) / int(r["ref_words"]), 2) == float(r["wer_norm"])
        words = sum(int(r["ref_words"]) for r in subset)
        errors = sum(int(r["errors"]) for r in subset)
        value = round(100 * errors / words, 2)
        assert (words, errors, value) == (expected["reference_words"], expected["errors"], expected["wer_percent"])
        print(name, expected["model"], str(errors) + "/" + str(words), str(value) + "%")
print("PASS: file hashes, 24 recorded result rows, and 12 pooled WER values")
