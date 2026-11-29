#!/usr/bin/env python3
"""Check a generated translation batch against its input.  Usage: check_batch.py A1"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POS = {"noun", "verb", "adjective", "adverb", "conjunction", "preposition", "measure word", "pronoun",
       "numeral", "particle", "interjection", "idiom", "phrase", "auxiliary verb"}
CATEGORIES = {"people", "family-relations", "body-health", "emotion-attitude", "personality", "mind-cognition",
              "communication", "society-politics", "law-rules", "economy-business", "work-career",
              "education-study", "science-technology", "nature-environment", "animals-plants", "weather-geography",
              "time-frequency", "quantity-degree", "space-direction", "change-process", "movement-action",
              "daily-life", "food-drink", "clothing-objects", "home-building", "transport-travel", "culture-arts",
              "sports-leisure", "media-information", "logic-connectives", "evaluation-quality", "interjection-misc"}
THAI = re.compile(r"[฀-๿]")


def main(name: str) -> int:
    kind = name[0]
    src = json.loads((ROOT / "data/batches/in" / f"{name}.json").read_text())
    out_path = ROOT / "data/batches/out" / f"{name}.json"
    try:
        out = json.loads(out_path.read_text())
    except Exception as e:  # noqa: BLE001
        print(f"INVALID JSON: {e}")
        return 1
    errs = []
    by = {o.get("hanzi"): o for o in out}
    for s in src:
        h = s["hanzi"]
        o = by.get(h)
        if not o:
            errs.append(f"{h}: missing")
            continue
        q = o.get("quiz_th", "")
        if not THAI.search(q) or len(q) > 40:
            errs.append(f"{h}: quiz_th must be short Thai (<=40 chars): {q!r}")
        if not set(o.get("part_of_speech", [])) <= POS or not o.get("part_of_speech"):
            errs.append(f"{h}: bad part_of_speech {o.get('part_of_speech')}")
        if o.get("category") not in CATEGORIES:
            errs.append(f"{h}: bad category {o.get('category')!r}")
        exs = o.get("examples", [])
        if kind == "A":
            want = [x for x in s["examples"] if x.strip() not in {"-", ""}]
            got = [x.get("chinese") for x in exs]
            if got != want:
                errs.append(f"{h}: examples must copy input chinese exactly and in order")
            if not s["meaning_th"] and not o.get("meaning_th"):
                errs.append(f"{h}: input has no Thai, provide meaning_th")
        else:
            if len(exs) < 2:
                errs.append(f"{h}: need 2 examples")
            for x in exs:
                if h not in x.get("chinese", "") and not any(v in x.get("chinese", "") for v in s.get("variants", [])):
                    errs.append(f"{h}: example must contain headword: {x.get('chinese')}")
            if not o.get("meaning_th"):
                errs.append(f"{h}: meaning_th required")
            if s["readings"] and len(o.get("readings", [])) != len(s["readings"]):
                errs.append(f"{h}: readings must mirror input readings")
        for x in exs:
            if not THAI.search(x.get("thai", "")):
                errs.append(f"{h}: example missing Thai: {x.get('chinese')}")
    extra = set(by) - {s["hanzi"] for s in src}
    if extra:
        errs.append(f"unexpected entries: {sorted(extra)[:10]}")
    print(f"{name}: {len(out)}/{len(src)} entries, {len(errs)} problems")
    for e in errs[:60]:
        print("  " + e)
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
