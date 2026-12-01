#!/usr/bin/env python3
"""Check one generated HSK 3.0 enrichment batch against its input.
Usage: check_hsk4_batch.py H01            (HSK 4 batches, data/batches/hsk4)
       check_hsk4_batch.py F1 hsk5v3      (Band 5 batches, data/batches/hsk5v3)"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POS = {"noun", "verb", "adjective", "adverb", "pronoun", "preposition", "conjunction", "measure word", "numeral",
       "particle", "interjection", "onomatopoeia", "idiom", "fixed expression", "other"}
CATEGORIES = {"people", "family-relations", "body-health", "emotion-attitude", "personality", "mind-cognition",
              "communication", "society-politics", "law-rules", "economy-business", "work-career",
              "education-study", "science-technology", "nature-environment", "animals-plants", "weather-geography",
              "time-frequency", "quantity-degree", "space-direction", "change-process", "movement-action",
              "daily-life", "food-drink", "clothing-objects", "home-building", "transport-travel", "culture-arts",
              "sports-leisure", "media-information", "logic-connectives", "evaluation-quality", "interjection-misc"}
THAI = re.compile(r"[฀-๿]")
HAN = re.compile(r"[㐀-鿿]")


def main(name: str, folder: str = "hsk4") -> int:
    src = json.loads((ROOT / "data/batches" / folder / "in" / f"{name}.json").read_text())
    try:
        out = json.loads((ROOT / "data/batches" / folder / "out" / f"{name}.json").read_text())
    except Exception as e:  # noqa: BLE001
        print(f"INVALID JSON: {e}")
        return 1
    by = {o.get("hanzi"): o for o in out}
    errs = []
    for s in src:
        h = s["hanzi"]
        o = by.get(h)
        if not o:
            errs.append(f"{h}: missing")
            continue
        if o.get("category") not in CATEGORIES:
            errs.append(f"{h}: bad category {o.get('category')!r}")
        senses = {x.get("source_id"): x for x in o.get("senses", [])}
        want = [r["source_id"] for r in s["rows"]]
        if sorted(senses) != sorted(want):
            errs.append(f"{h}: senses must be exactly one per source_id {want}, got {sorted(senses)}")
            continue
        n_examples = 0
        quiz = []
        for sid in want:
            x = senses[sid]
            q = x.get("quiz_th", "")
            if not THAI.search(q) or len(q) > 40:
                errs.append(f"{h}/{sid}: quiz_th must be short Thai (<=40): {q!r}")
            quiz.append(q)
            if not x.get("meaning_th") or not all(THAI.search(m) for m in x["meaning_th"]):
                errs.append(f"{h}/{sid}: meaning_th must be a non-empty list of Thai strings")
            if not x.get("meaning_en"):
                errs.append(f"{h}/{sid}: meaning_en required")
            if not x.get("pos") or not set(x["pos"]) <= POS:
                errs.append(f"{h}/{sid}: bad pos {x.get('pos')}")
            if not isinstance(x.get("traditional"), str) or not HAN.search(x.get("traditional", "")):
                errs.append(f"{h}/{sid}: traditional required")
            for ex in x.get("examples", []):
                n_examples += 1
                zh = ex.get("chinese", "")
                if h not in zh:
                    errs.append(f"{h}/{sid}: example must contain {h}: {zh}")
                if not THAI.search(ex.get("thai", "")):
                    errs.append(f"{h}/{sid}: example missing Thai")
            if len(want) > 1 and not x.get("examples"):
                errs.append(f"{h}/{sid}: each sense needs at least one example")
        if n_examples < 2:
            errs.append(f"{h}: need at least 2 examples in total")
        if len(set(quiz)) != len(quiz):
            errs.append(f"{h}: quiz_th of different rows must differ (they are separate senses): {quiz}")
    extra = set(by) - {s['hanzi'] for s in src}
    if extra:
        errs.append(f"unexpected entries: {sorted(extra)[:10]}")
    print(f"{name}: {len(out)}/{len(src)} headwords, {len(errs)} problems")
    for e in errs[:60]:
        print("  " + e)
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "hsk4"))
