#!/usr/bin/env python3
"""Build the independent HSK 3.0 datasets (GF0025-2021):
  hsk3    HSK 3 (3.0) = Bands 1–3   → public/data/hsk3/vocabulary.json     (build --dataset hsk3)
  hsk4    HSK 4 (3.0) = Bands 1–4   → public/data/hsk4/vocabulary.json
  hsk5v3  HSK 5 (3.0) = Bands 1–5   → public/data/hsk5v3/vocabulary.json   (build --dataset hsk5v3)

The old HSK 5 dataset (public/data/vocabulary.json) is never written by this script.

Steps (each is a sub-command):
  validate   check the five reference CSVs (row counts, ids, bands, empty cells)
  batches    write enrichment batch inputs to data/batches/hsk4/in/ (grouped by headword)
  build      merge base rows + data/translations/hsk4-enrichment.json → public/data/hsk4/vocabulary.json
             and reports/hsk4-dataset-report.json

The HSK 5 dataset is never read for writing here.
"""
from __future__ import annotations

import collections
import csv
import json
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "data" / "reference" / "hsk30"
EXPECTED = {1: 500, 2: 772, 3: 973, 4: 1000, 5: 1071}
ENRICH = ROOT / "data" / "translations" / "hsk4-enrichment.json"          # senses for Band 1–4 rows
ENRICH_B5 = ROOT / "data" / "translations" / "hsk30-band5-enrichment.json"  # senses for Band 5 rows
DATASET_CFG = {
    "hsk3": {"bands": (1, 2, 3), "prefix": "hsk3-", "level": "HSK3",
             "out": ROOT / "public" / "data" / "hsk3" / "vocabulary.json", "report": ROOT / "reports" / "hsk3-dataset-report.json"},
    "hsk4": {"bands": (1, 2, 3, 4), "prefix": "hsk4-", "level": "HSK4",
             "out": ROOT / "public" / "data" / "hsk4" / "vocabulary.json", "report": ROOT / "reports" / "hsk4-dataset-report.json"},
    "hsk5v3": {"bands": (1, 2, 3, 4, 5), "prefix": "hsk5v3-", "level": "HSK5-3.0",
               "out": ROOT / "public" / "data" / "hsk5v3" / "vocabulary.json", "report": ROOT / "reports" / "hsk5v3-dataset-report.json"},
}
BATCH_IN = ROOT / "data" / "batches" / "hsk4" / "in"

POS_CODES = ["noun", "verb", "adjective", "adverb", "pronoun", "preposition", "conjunction", "measure word",
             "numeral", "particle", "interjection", "onomatopoeia", "idiom", "fixed expression", "other"]


def load_band(b: int) -> list[dict]:
    with open(REF / f"hsk30-band{b}.csv", encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def normalize_word(raw: str) -> dict:
    """Keep the original; derive a comparison headword without discarding information.

    '称1' -> hanzi 称, homograph 1      '…极了' -> hanzi 极了, pattern '…极了'
    """
    s = unicodedata.normalize("NFC", raw).strip()
    out = {"raw": raw, "homograph": None, "pattern": None}
    m = re.search(r"(\d+)$", s)
    if m:
        out["homograph"] = int(m.group(1))
        s = s[: m.start()]
    if "…" in s or "..." in s:
        out["pattern"] = s
        s = s.replace("…", "").replace("...", "")
    out["hanzi"] = re.sub(r"\s+", "", s)
    return out


def parse_official(entry: str, pinyin: str) -> dict:
    """'爸爸|爸' → variants; '家（科学家）' → usage example; '有（一）些' → optional infix."""
    info = {"variants": [], "usage_example": None, "optional_form": None}
    forms = entry.split("|")
    pys = pinyin.split("|")
    if len(forms) > 1:
        info["variants"] = [{"hanzi": f, "pinyin": pys[i] if i < len(pys) else None} for i, f in enumerate(forms[1:], 1)]
    m = re.fullmatch(r"(.+?)（(.+?)）", forms[0])
    if m:
        inner = m.group(2)
        if m.group(1) in inner:  # 家（科学家）: example compound
            info["usage_example"] = inner
        else:
            info["usage_example"] = inner
    m2 = re.fullmatch(r"(.*?)（(.+?)）(.+)", forms[0])
    if m2:  # 有（一）些
        info["optional_form"] = m2.group(1) + m2.group(2) + m2.group(3)
        info["usage_example"] = None
    return info


def validate() -> dict:
    report = {"files": {}, "problems": []}
    for b, exp in EXPECTED.items():
        rows = load_band(b)
        ids = [r["id"] for r in rows]
        nums = [int(i.rsplit("-", 1)[-1]) for i in ids]
        problems = []
        if len(rows) != exp:
            problems.append(f"expected {exp} rows, found {len(rows)}")
        if len(set(ids)) != len(ids):
            problems.append("duplicate ids")
        if sorted(nums) != list(range(1, len(rows) + 1)):
            problems.append("id sequence has gaps")
        if {r["band"] for r in rows} != {str(b)}:
            problems.append(f"band column values {sorted({r['band'] for r in rows})}")
        empty = [r["id"] for r in rows if not r["word"].strip() or not r["pinyin"].strip()]
        if empty:
            problems.append(f"empty word/pinyin: {empty}")
        mism = [r["id"] for r in rows if r["word"] != r["official_entry"] or r["pinyin"] != r["official_pinyin"]]
        within = collections.Counter(normalize_word(r["word"])["hanzi"] for r in rows)
        report["files"][f"band{b}"] = {
            "rows": len(rows), "expected": exp, "ok": not problems, "problems": problems,
            "unique_headwords": len(within),
            "repeated_headwords_within_band": {h: c for h, c in within.items() if c > 1},
            "rows_with_annotated_official_entry": len(mism),
        }
        report["problems"] += [f"band{b}: {p}" for p in problems]
    return report


def base_rows(bands=(1, 2, 3, 4)) -> list[dict]:
    out = []
    for b in bands:
        for r in load_band(b):
            n = normalize_word(r["word"])
            out.append({
                "source_id": r["id"], "band": b, "word_raw": r["word"], "hanzi": n["hanzi"],
                "homograph": n["homograph"], "pattern": n["pattern"], "pinyin": unicodedata.normalize("NFC", r["pinyin"]),
                "official_entry": r["official_entry"], "official_pinyin": r["official_pinyin"],
                **parse_official(r["official_entry"], r["official_pinyin"]),
            })
    return out


def grouped(bands=(1, 2, 3, 4)) -> dict[str, list[dict]]:
    g: dict[str, list[dict]] = collections.OrderedDict()
    for r in base_rows(bands):
        g.setdefault(r["hanzi"], []).append(r)
    return g


def write_batches(n_batches: int = 16):
    groups = list(grouped().items())
    BATCH_IN.mkdir(parents=True, exist_ok=True)
    size = -(-len(groups) // n_batches)
    for i in range(n_batches):
        chunk = groups[i * size:(i + 1) * size]
        payload = [{"hanzi": h, "rows": [{k: r[k] for k in ("source_id", "band", "word_raw", "pinyin", "official_entry",
                                                          "official_pinyin", "pattern", "usage_example", "optional_form")}
                                         for r in rows]} for h, rows in chunk]
        (BATCH_IN / f"H{i + 1:02d}.json").write_text(json.dumps(payload, ensure_ascii=False, indent=1))
    print(f"{len(groups)} headwords → {n_batches} batches of ≤{size}")


def load_enrichment(bands) -> dict:
    """Merge per-row senses from the Band 1–4 and Band 5 enrichment files (keyed by headword)."""
    merged: dict[str, dict] = {}
    files = [ENRICH] + ([ENRICH_B5] if 5 in bands else [])
    for f in files:
        if not f.exists():
            continue
        for h, e in json.loads(f.read_text()).items():
            m = merged.setdefault(h, {"category": e.get("category"), "senses": []})
            m["category"] = m["category"] or e.get("category")
            m["senses"] += e.get("senses", [])
    return merged


def build(dataset: str = "hsk4"):
    from opencc import OpenCC
    from enrich import sentence_pinyin
    from vocab_common import display_pinyin

    cfg = DATASET_CFG[dataset]
    bands = cfg["bands"]
    OUT, REPORT = cfg["out"], cfg["report"]
    cc = OpenCC("s2tw")
    enrichment = load_enrichment(bands)
    groups = grouped(bands)
    vocab_words = {h for h in groups if len(h) > 1}
    entries, review = [], []
    for hanzi, rows in groups.items():
        e = enrichment.get(hanzi, {})
        senses = {s["source_id"]: s for s in e.get("senses", [])}
        readings = []
        for r in rows:
            s = senses.get(r["source_id"], {})
            if not s:
                review.append({"hanzi": hanzi, "source_id": r["source_id"], "issue": "no enrichment for row"})
            pos = [p for p in s.get("pos", []) if p in POS_CODES]
            trad_cc = cc.convert(hanzi)
            trad_llm = s.get("traditional") or trad_cc
            if s and trad_llm != trad_cc:
                review.append({"hanzi": hanzi, "source_id": r["source_id"], "issue": "traditional form differs",
                               "opencc": trad_cc, "enrichment": trad_llm})
            if s.get("uncertain"):
                review.append({"hanzi": hanzi, "source_id": r["source_id"], "issue": "flagged uncertain by enrichment",
                               "note": s.get("note")})
            readings.append({
                "pinyin": display_pinyin(r["pinyin"]),
                "meaning_th": s.get("meaning_th", []),
                "meaning_en": s.get("meaning_en", []),
                "quiz_th": s.get("quiz_th", ""),
                "part_of_speech": pos,
                "pos_uncertain": bool(s.get("pos_uncertain")),
                "traditional": trad_llm,
                "source": "HSK30",
                "source_id": r["source_id"],
                "band": r["band"],
                "official_entry": r["official_entry"],
                "official_pinyin": r["official_pinyin"],
                "homograph": r["homograph"],
                "thai_generated": bool(s),
            })
        first = readings[0]
        examples = []
        for s in e.get("senses", []):
            for x in s.get("examples", []):
                if x.get("chinese") and x["chinese"] not in {y["chinese"] for y in examples}:
                    examples.append({"chinese": x["chinese"], "thai": x.get("thai"), "pinyin": sentence_pinyin(x["chinese"], hanzi, first["pinyin"], vocab_words) if CJK_ONLY.fullmatch(hanzi) else None,
                                     "thai_generated": True, "example_generated": True, "source_id": s["source_id"]})
        variants = sorted({v["hanzi"] for r in rows for v in r["variants"]} | {r["optional_form"] for r in rows if r["optional_form"]})
        notes = [f"{r['source_id']}: official entry {r['official_entry']} ({r['official_pinyin']})" for r in rows if r["official_entry"] != r["word_raw"]]
        multi = len(rows) > 1
        entries.append({
            "id": f"{cfg['prefix']}{hanzi}",
            "hanzi": hanzi,
            "traditional": first["traditional"] if first["traditional"] != hanzi else None,
            "pinyin": first["pinyin"],
            "quiz_th": first["quiz_th"],
            "meaning_th": first["meaning_th"] if not multi else _uniq(m for r in readings for m in r["meaning_th"]),
            "meaning_en": first["meaning_en"] if not multi else _uniq(m for r in readings for m in r["meaning_en"]),
            "part_of_speech": _uniq(p for r in readings for p in r["part_of_speech"]),
            "category": e.get("category"),
            "level": cfg["level"],
            "dataset": dataset,
            "band": min(r["band"] for r in rows),
            "bands": sorted({r["band"] for r in rows}),
            "sources": ["HSK30"],
            "primary_source": "HSK30",
            "source_refs": {"HSK30": [r["source_id"] for r in rows]},
            "tags": [],
            "examples": examples,
            "readings": readings if multi else [],
            "variants": variants,
            "notes": notes + ([f"pattern: {rows[0]['pattern']}"] if rows[0]["pattern"] else []),
            "thai_generated": True,
        })
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"schemaVersion": 1, "dataset": dataset, "count": len(entries), "rowCount": sum(len(r) for r in groups.values()),
                               "vocabulary": entries}, ensure_ascii=False, separators=(",", ":")))
    v = validate()
    missing_th = [x["hanzi"] for x in entries if not x["quiz_th"]]
    report = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "reference_validation": v,
        "dataset": dataset,
        "bands": list(bands),
        "rows_total": sum(len(r) for r in groups.values()),
        "expected_rows": sum(EXPECTED[b] for b in bands),
        "unique_headwords": len(entries),
        "headwords_with_multiple_rows": {h: [(r["band"], r["pinyin"]) for r in rs] for h, rs in groups.items() if len(rs) > 1},
        "rows_per_band": {b: sum(1 for rs in groups.values() for r in rs if r["band"] == b) for b in bands},
        "entries_missing_thai": missing_th,
        "rows_without_pos": [r["source_id"] for x in entries for r in (x["readings"] or [None]) if r and not r["part_of_speech"]]
                            + [x["source_refs"]["HSK30"][0] for x in entries if not x["readings"] and not x["part_of_speech"]],
        "manual_review": review,
    }
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=1))
    print(f"{dataset}: {report['rows_total']} rows / {len(entries)} headwords; missing Thai {len(missing_th)}; review {len(review)}")


CJK_ONLY = re.compile(r"[㐀-鿿]+")


def _uniq(it):
    out = []
    for x in it:
        if x and x not in out:
            out.append(x)
    return out


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "build"
    if cmd == "validate":
        print(json.dumps(validate(), ensure_ascii=False, indent=1))
    elif cmd == "batches":
        write_batches()
    else:
        build(sys.argv[sys.argv.index("--dataset") + 1] if "--dataset" in sys.argv else "hsk4")
