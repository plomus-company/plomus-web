# AI-001 CPU transcription measurements

Source article: https://creator-blog.plomus.com/2026/10/free-accurate-podcast-transcript.html

Version 1, published 2026-10-29. Original runs: Earnings-21, 2026-10-27;
AMI, 2026-10-28. This package is a selected public record, not a new benchmark.

Files: earnings21-results.csv (12 model/file rows), ami-results.csv (12 rows),
environment.txt, sources.md, selected methods, manifest.json, verify_results.py.
The exported ami_summarize.py uses this package's earnings21-results.csv;
only that layout path differs from the preserved experiment method.
CSV times exclude downloads and report model loading separately. Blank peak RSS
values are unknown, not zero. AMI and Earnings-21 ran on different machines.
The AMI CSV excludes the separate same-machine Cumulus rerun.

Run `python3 verify_results.py` inside this directory to verify file integrity
and recalculate pooled WER from recorded counts. This does not rerun recognition
or independently rescore transcripts. The method scripts explain how those
counts were obtained; a full rerun needs the upstream audio, annotations, model
files and recorded dependencies. AMI references use segment-start ordering.

Audio, reference/hypothesis transcripts, model files, and internal operations
documents are deliberately absent. See sources.md for attribution and inputs.
