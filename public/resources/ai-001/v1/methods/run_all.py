#!/usr/bin/env python3
"""Run transcribe.py once per model in a fresh process (sequentially, so models
don't compete for the 4 CPU cores) and record peak memory (ru_maxrss).
Usage: python run_all.py MODELS_DIR AUDIO.wav OUT_DIR model1 model2 ..."""
import json, os, resource, subprocess, sys, time

mdir, audio, out = sys.argv[1:4]
here = os.path.dirname(os.path.abspath(__file__))
for m in sys.argv[4:]:
    before = resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss
    w0 = time.perf_counter()
    subprocess.run([sys.executable, "-I", os.path.join(here, "transcribe.py"), m, mdir, audio, out], check=True)
    wall = time.perf_counter() - w0
    peak_mb = resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss / 1024
    p = os.path.join(out, f"{m}.json")
    info = json.load(open(p))
    # ru_maxrss of children is a running max; only trustworthy when it grows,
    # so models are run smallest-first and we note when it didn't grow.
    info["process_wall_seconds"] = round(wall, 2)
    info["peak_rss_mb_upper_bound"] = round(peak_mb)
    info["peak_rss_grew"] = peak_mb > before / 1024
    json.dump(info, open(p, "w"), indent=1)
