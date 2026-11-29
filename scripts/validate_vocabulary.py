#!/usr/bin/env python3
"""Validate the merged dataset and write reports/vocabulary-audit.json.

Every number in the report is computed from the extracted data – nothing is hardcoded.
Exit code is non-zero if a *blocking* problem is found (lost entries, unstable IDs,
duplicate IDs). Data-quality warnings are reported but do not fail the run.
"""
from __future__ import annotations

import collections
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from vocab_common import segment_pinyin  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
INTER = ROOT / "data" / "intermediate"
VOCAB = ROOT / "public" / "data" / "vocabulary.json"
REPORT = ROOT / "reports" / "vocabulary-audit.json"
CJK = re.compile(r"[㐀-鿿]")
THAI = re.compile(r"[฀-๿]")


def hanzi_count(s: str) -> int:
    return len(CJK.findall(s))


def pinyin_issue(hanzi: str, pinyin: str) -> str | None:
    if re.search(r"[（(]", pinyin):
        return "pinyin contains optional/bracketed syllables"
    seg = segment_pinyin(pinyin)
    if seg is None:
        return "pinyin cannot be segmented into valid syllables"
    n = hanzi_count(hanzi)
    erhua = 1 if hanzi.endswith("儿") and seg[-1] == "r" else 0
    if len(seg) - erhua != n - erhua and len(seg) != n:
        # segmentation is ambiguous (e.g. 'xian' vs 'xi'+'an') – only flag clear mismatches
        if abs(len(seg) - n) > 1:
            return f"syllable count {len(seg)} ≠ character count {n}"
    return None


def main():
    hsk = json.loads((INTER / "hsk5_raw.json").read_text())
    band = json.loads((INTER / "band5_raw.json").read_text())
    log = json.loads((INTER / "merge_log.json").read_text())
    data = json.loads(VOCAB.read_text())
    vocab = data["vocabulary"]
    blocking, review = [], []

    def numbering(entries):
        nos = [e["no"] for e in entries]
        return {"max_no": max(nos), "missing_numbers": sorted(set(range(1, max(nos) + 1)) - set(nos)),
                "repeated_numbers": sorted(n for n, c in collections.Counter(nos).items() if c > 1)}

    hsk_heads = collections.Counter(e["hanzi"] for e in log["hsk_entries"])
    band_heads = collections.Counter(e["hanzi"] for e in log["band_entries"])
    overlap = set(hsk_heads) & set(band_heads)
    unique_total_formula = len(hsk_heads) + len(band_heads) - len(overlap)

    # ---- accounting: every extracted entry must land in exactly one headword --
    refs = collections.Counter()
    for v in vocab:
        for src, nos in v["source_refs"].items():
            for n in nos:
                refs[(src, n)] += 1
    unaccounted = [("HSK5", e["no"]) for e in hsk["entries"] if refs[("HSK5", e["no"])] != 1] + \
                  [("BAND5", e["no"]) for e in band["entries"] if refs[("BAND5", e["no"])] != 1]
    if unaccounted:
        blocking.append({"type": "unaccounted_entries", "entries": unaccounted})
    if unique_total_formula != len(vocab):
        blocking.append({"type": "count_mismatch", "formula": unique_total_formula, "dataset": len(vocab)})
    ids = collections.Counter(v["id"] for v in vocab)
    if any(c > 1 for c in ids.values()):
        blocking.append({"type": "duplicate_ids", "ids": [i for i, c in ids.items() if c > 1]})
    bad_ids = [v["id"] for v in vocab if v["id"] != f"vocab-{v['hanzi']}"]
    if bad_ids:
        blocking.append({"type": "unstable_ids", "ids": bad_ids})

    # ---- data-quality review items --------------------------------------- #
    for v in vocab:
        if not re.fullmatch(r"[㐀-鿿]+", v["hanzi"]):
            review.append({"type": "non_cjk_headword", "hanzi": v["hanzi"]})
        for r in (v["readings"] or [{"pinyin": v["pinyin"]}]):
            issue = pinyin_issue(v["hanzi"], r["pinyin"])
            if issue:
                review.append({"type": "pinyin", "hanzi": v["hanzi"], "pinyin": r["pinyin"],
                               "sources": v["sources"], "issue": issue})
        if not v["meaning_en"]:
            review.append({"type": "missing_english", "hanzi": v["hanzi"]})
        for t in v["meaning_th"]:
            if "#" in t:  # unrepaired glyph; commas inside Thai are genuine (Latin-font spans)
                review.append({"type": "thai_glyph_artifact", "hanzi": v["hanzi"], "text": t})
        if v["primary_source"] == "HSK5" and not v["meaning_th"]:
            review.append({"type": "hsk_entry_without_thai", "hanzi": v["hanzi"],
                           "meaning_en": v["meaning_en"]})
        for ex in v["examples"]:
            if v["hanzi"] not in ex["chinese"]:
                review.append({"type": "example_missing_headword", "hanzi": v["hanzi"], "example": ex["chinese"]})
    for e in hsk["entries"]:
        if any(x.strip() == "-" for x in e["examples_raw"]):
            review.append({"type": "hsk_placeholder_example", "hanzi": e["hanzi"], "no": e["no"]})
    for d in log["decisions"]:
        if d["type"] == "invalid_band_pinyin_ignored":
            review.append({"type": "band_pinyin_typo", **d})
    for e in log["band_entries"]:
        if e["normalized"]:
            review.append({"type": "band_headword_normalized", "raw": e["raw"], "hanzi": e["hanzi"],
                           "no": e["no"], "pos": e["pos"], "homograph": e["homograph"]})

    band_only = [v for v in vocab if v["primary_source"] == "BAND5"]
    thai_missing = [v["hanzi"] for v in vocab if not v["meaning_th"]]
    polyphonic = [{"hanzi": v["hanzi"], "readings": [r["pinyin"] for r in v["readings"]],
                   "sources": v["sources"]} for v in vocab if len(v["readings"]) > 1]
    hsk_ex = sum(len(v["examples"]) for v in vocab)
    ex_th = sum(1 for v in vocab for x in v["examples"] if x.get("thai"))
    ex_py = sum(1 for v in vocab for x in v["examples"] if x.get("pinyin"))

    report = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "sources": {"primary": hsk["source"], "supplementary": band["source"]},
        "hsk5": {
            "extracted_entries": len(hsk["entries"]),
            **numbering(hsk["entries"]),
            "unique_headwords": len(hsk_heads),
            "duplicate_entries_within_file": sum(c - 1 for c in hsk_heads.values()),
            "duplicate_headwords": [h for h, c in hsk_heads.items() if c > 1],
            "entries_with_traditional": sum(1 for e in hsk["entries"] if e["traditional"]),
            "entries_with_thai": sum(1 for e in log["hsk_entries"] if e["has_thai"]),
            "example_sentences": hsk_ex,
        },
        "band5": {
            "extracted_entries": len(band["entries"]),
            **numbering(band["entries"]),
            "unique_headwords": len(band_heads),
            "duplicate_entries_within_file": sum(c - 1 for c in band_heads.values()),
            "duplicate_headwords": {h: [e["no"] for e in log["band_entries"] if e["hanzi"] == h]
                                    for h, c in band_heads.items() if c > 1},
            "headwords_with_annotations_removed": sum(1 for e in log["band_entries"] if e["normalized"]),
        },
        "merge": {
            "overlapping_headwords": len(overlap),
            "supplementary_words_added": len(band_only),
            "formula": "unique HSK5 + unique BAND5 − overlap",
            "formula_result": unique_total_formula,
            "final_unique_vocabulary": len(vocab),
            "every_extracted_entry_accounted_for": not unaccounted,
            "words_with_multiple_pronunciations": len(polyphonic),
            "polyphonic_words": polyphonic,
            "merge_decisions": collections.Counter(d["type"] for d in log["decisions"]),
            "decision_details": log["decisions"],
        },
        "translation_status": {
            "words_missing_thai": len(thai_missing),
            "band_only_words_missing_thai": sum(1 for v in band_only if not v["meaning_th"]),
            "band_only_words_with_generated_thai": sum(1 for v in band_only if v["thai_generated"]),
            "examples_total": hsk_ex,
            "examples_with_thai": ex_th,
            "examples_with_pinyin": ex_py,
            "words_without_examples": sum(1 for v in vocab if not v["examples"]),
        },
        "blocking_problems": blocking,
        "manual_review": {"count": len(review),
                          "by_type": collections.Counter(r["type"] for r in review),
                          "items": review},
    }
    meta = {
        "schemaVersion": 1,
        "generatedAt": report["generatedAt"],
        "totalVocabulary": len(vocab),
        "overlap": len(overlap),
        "sources": {
            "HSK5": {"file": hsk["source"], "entries": len(hsk["entries"]), "uniqueHeadwords": len(hsk_heads)},
            "BAND5": {"file": band["source"], "entries": len(band["entries"]), "uniqueHeadwords": len(band_heads)},
        },
        "supplementaryAdded": len(band_only),
        "polyphonicWords": len(polyphonic),
        "generatedThaiWords": sum(1 for v in vocab if v.get("thai_generated")),
    }
    (ROOT / "public" / "data" / "metadata.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=1, default=dict))
    m = report["merge"]
    print(f"HSK5 {report['hsk5']['extracted_entries']} entries / {report['hsk5']['unique_headwords']} unique; "
          f"BAND5 {report['band5']['extracted_entries']} / {report['band5']['unique_headwords']}; "
          f"overlap {m['overlapping_headwords']}; total {m['final_unique_vocabulary']}")
    print(f"manual review items: {len(review)}  blocking: {len(blocking)}")
    sys.exit(1 if blocking else 0)


if __name__ == "__main__":
    main()
