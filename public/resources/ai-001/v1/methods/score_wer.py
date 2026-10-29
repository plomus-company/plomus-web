#!/usr/bin/env python3
"""Score transcripts against a reference with jiwer.
Non-speech tags are stripped from the hypothesis first (see strip_tags).
Two scores per file:
  wer_basic: lowercase, punctuation stripped, whitespace collapsed
  wer_norm : OpenAI Whisper's EnglishTextNormalizer (whisper_normalizer package)
             applied to both sides (numbers, spellings, contractions unified)
Usage: python score_wer.py REFERENCE(.nlp|.txt) HYP1.txt [HYP2.txt ...]"""
import json, re, sys, jiwer
from whisper_normalizer.english import EnglishTextNormalizer

def load_ref(path):
    if path.endswith(".nlp"):          # Earnings-21 token file
        rows = [l.rstrip("\n").split("|") for l in open(path)][1:]
        return " ".join(r[0] + r[4] for r in rows)
    return open(path).read()

TAG = re.compile(r"[\(\[][^\(\)\[\]]{0,40}[\)\]]|[\(\[][a-zA-Z ]{1,30}(?=\s)")

def strip_tags(t):
    """Remove non-speech tags such as (static), [AUDIO OUT] or an unclosed
    "(buzzing". Whisper emits these; left in, an unclosed bracket makes the
    Whisper normalizer delete everything up to the next ')' or ']'."""
    t = TAG.sub(" ", t)
    return re.sub(r"[\(\)\[\]]", " ", t)

def basic(t):
    t = t.lower().replace("-", " ")
    t = re.sub(r"[^a-z0-9' ]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()

norm = EnglishTextNormalizer()
ref = load_ref(sys.argv[1])
rows = []
for hyp_path in sys.argv[2:]:
    raw = open(hyp_path).read()
    hyp = strip_tags(raw)
    out = {"file": hyp_path.split("/")[-1], "nonspeech_tags": len(TAG.findall(raw))}
    for label, f in (("basic", basic), ("norm", lambda t: re.sub(r"\s+", " ", norm(t)).strip())):
        r, h = f(ref), f(hyp)
        o = jiwer.process_words(r, h)
        out[f"wer_{label}"] = round(o.wer * 100, 2)
        if label == "norm":
            out.update(ref_words=len(r.split()), hyp_words=len(h.split()),
                       substitutions=o.substitutions, deletions=o.deletions, insertions=o.insertions)
    rows.append(out)
    print(json.dumps(out))
