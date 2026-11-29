#!/usr/bin/env python3
"""Collect generated content batches into data/translations/enrichment.json.

data/batches/out/{A*,B*}.json are produced during development (Thai glosses, example
translations, new examples for Band-5-only words).  This script validates and folds them
into one committed file keyed by headword, which merge_vocabulary.py consumes.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BATCH_IN = ROOT / "data" / "batches" / "in"
BATCH_OUT = ROOT / "data" / "batches" / "out"
OUT = ROOT / "data" / "translations" / "enrichment.json"


def main():
    enrichment: dict[str, dict] = json.loads(OUT.read_text()) if OUT.exists() else {}
    for out_file in sorted(BATCH_OUT.glob("[AB]*.json")):
        kind = out_file.stem[0]
        src = {e["hanzi"]: e for e in json.loads((BATCH_IN / out_file.name).read_text())}
        for o in json.loads(out_file.read_text()):
            h = o["hanzi"]
            if h not in src:
                raise SystemExit(f"{out_file.name}: unexpected headword {h}")
            rec = {
                "kind": "hsk5" if kind == "A" else "band5",
                "quiz_th": o["quiz_th"].strip(),
                "part_of_speech": o["part_of_speech"],
                "category": o["category"],
                "examples": [{"chinese": x["chinese"].strip(), "thai": x["thai"].strip()} for x in o.get("examples", [])],
            }
            if o.get("meaning_th"):
                rec["meaning_th"] = [m.strip() for m in o["meaning_th"] if m.strip()]
            if o.get("readings"):
                rec["readings"] = o["readings"]
            if o.get("pinyin_fix"):
                rec["pinyin_fix"] = o["pinyin_fix"]
            enrichment[h] = rec
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(dict(sorted(enrichment.items())), ensure_ascii=False, indent=1))
    print(f"enrichment entries: {len(enrichment)} → {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
