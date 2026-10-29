#!/usr/bin/env python3
"""Build one plain-text reference transcript per AMI meeting from the AMI
manual annotations (ami_public_manual_1.6.2.zip, CC BY 4.0).

The models in this test write ONE text stream for the whole mixed recording,
so the reference must be one stream too. Method:
  - every speaker's words come from words/<meeting>.<spk>.words.xml (<w> only;
    <vocalsound>, <disfmarker>, <gap>, <pause> are not words and are skipped;
    punc="true" tokens are glued to the previous word like the Earnings-21
    .nlp punctuation column),
  - words are grouped into the annotators' own utterance segments
    (segments/<meeting>.<spk>.segments.xml, nite:child id range),
  - segments of all speakers are sorted by segment start time and joined.
When two people talk at once, each person's whole segment stays together
(the order of overlapping segments follows their start time).

Usage: python ami_reference.py ANN_DIR MEETING > MEETING.ref.txt
       (stderr: word counts, words not inside any segment)"""
import glob, os, re, sys
import xml.etree.ElementTree as ET

NITE = "{http://nite.sourceforge.net/}"
ann, meeting = sys.argv[1], sys.argv[2]

segments, total_w, in_seg = [], 0, set()
for wf in sorted(glob.glob(os.path.join(ann, "words", f"{meeting}.*.words.xml"))):
    spk = wf.split(".")[-3]
    elems = list(ET.parse(wf).getroot())
    pos = {e.get(NITE + "id"): i for i, e in enumerate(elems)}
    total_w += sum(1 for e in elems if e.tag == "w")
    sf = os.path.join(ann, "segments", f"{meeting}.{spk}.segments.xml")
    for seg in ET.parse(sf).getroot():
        start = float(seg.get("transcriber_start"))
        toks = []
        for ch in seg:
            m = re.search(r"#id\(([^)]+)\)(?:\.\.id\(([^)]+)\))?", ch.get("href", ""))
            if not m:
                continue
            a = pos[m.group(1)]; b = pos[m.group(2) or m.group(1)]
            for i in range(a, b + 1):
                e = elems[i]
                if e.tag != "w" or not (e.text or "").strip():
                    continue
                in_seg.add((spk, i))
                t = e.text.strip()
                if e.get("punc") == "true" and toks:
                    toks[-1] += t
                elif e.get("punc") != "true":
                    toks.append(t)
        if toks:
            segments.append((start, spk, " ".join(toks)))

segments.sort()
print(" ".join(t for _, _, t in segments))
print(f"{meeting}: {total_w} <w> elements, {len(in_seg)} inside segments, "
      f"{len(segments)} segments, speakers {sorted({s for _, s, _ in segments})}",
      file=sys.stderr)
