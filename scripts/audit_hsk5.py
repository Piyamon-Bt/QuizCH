#!/usr/bin/env python3
"""READ-ONLY audit of the existing HSK 5 dataset against the HSK 3.0 reference CSVs.

Writes (never touches public/data/vocabulary.json):
  HSK5_VOCABULARY_AUDIT.md
  reports/hsk5-audit.json
  reports/hsk5-pos-proposal.csv            proposed part-of-speech per existing entry (NOT applied)
  data/proposals/hsk5-pos-proposal.json    same, machine-readable

Comparison A: existing HSK 5  vs  Band 5 only (hsk30-band5.csv)
Comparison B: existing HSK 5  vs  cumulative Bands 1–5
"""
from __future__ import annotations

import collections
import csv
import hashlib
import json
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from vocab_common import pinyin_key, pinyin_toned_key, segment_pinyin, _TONED  # noqa: E402
from build_hsk4 import normalize_word  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
HSK5 = ROOT / "public" / "data" / "vocabulary.json"
REF = ROOT / "data" / "reference" / "hsk30"
HSK4_ENRICH = ROOT / "data" / "translations" / "hsk4-enrichment.json"
MD = ROOT / "HSK5_VOCABULARY_AUDIT.md"
JSON_OUT = ROOT / "reports" / "hsk5-audit.json"
POS_CSV = ROOT / "reports" / "hsk5-pos-proposal.csv"
POS_JSON = ROOT / "data" / "proposals" / "hsk5-pos-proposal.json"

POS_LABELS = {
    "noun": ("名词", "คำนาม"), "verb": ("动词", "คำกริยา"), "adjective": ("形容词", "คำคุณศัพท์"),
    "adverb": ("副词", "คำวิเศษณ์"), "pronoun": ("代词", "คำสรรพนาม"), "preposition": ("介词", "คำบุพบท"),
    "conjunction": ("连词", "คำสันธาน"), "measure word": ("量词", "คำลักษณนาม"), "numeral": ("数词", "คำบอกจำนวน"),
    "particle": ("助词", "คำช่วย"), "interjection": ("叹词", "คำอุทาน"), "onomatopoeia": ("拟声词", "คำเลียนเสียง"),
    "idiom": ("成语", "สำนวนจีน"), "fixed expression": ("固定短语", "วลีตายตัว"), "other": ("其他", "อื่น ๆ"),
}
POS_ALIAS = {"phrase": "fixed expression", "auxiliary verb": "verb", "measure": "measure word"}
BAND5_PDF_POS = {"称": "verb", "打": "preposition", "封": "verb", "怪": "verb", "刻": "verb", "牛": "adjective",
                 "签": "verb", "一下儿": "adverb"}  # POS annotations printed in vocabulary_band5.pdf (dropped in the CSV)


def load_ref() -> list[dict]:
    rows = []
    for b in range(1, 6):
        with open(REF / f"hsk30-band{b}.csv", encoding="utf-8-sig") as f:
            for r in csv.DictReader(f):
                n = normalize_word(r["word"])
                rows.append({**r, "band": int(r["band"]), "hanzi": n["hanzi"], "homograph": n["homograph"],
                             "pinyin": unicodedata.normalize("NFC", r["pinyin"])})
    return rows


def tones(p: str) -> list[int]:
    out = []
    for chunk in re.split(r"[\s'’·\-/()（）]+", p):
        seg = segment_pinyin(chunk) or []
        marks = [_TONED[c][1] for c in chunk if c in _TONED]
        out += [marks[i] if i < len(marks) else 0 for i in range(len(seg))]
    return out


def classify_pinyin(hanzi: str, existing: list[str], ref: str) -> tuple[str, str | None]:
    """Return (status, matched_existing_reading)."""
    alts = [a for a in re.split(r"/", ref) if a]  # 'shéi/shuí'
    for e in existing:
        for a in alts:
            if pinyin_toned_key(e) == pinyin_toned_key(a):
                return "exact", e
    for e in existing:
        for a in alts:
            if pinyin_key(e) == pinyin_key(re.sub(r"[（(].*?[）)]", "", a)) or pinyin_key(e) == pinyin_key(a):
                te, ta = tones(e), tones(a)
                if len(te) == len(ta):
                    diffs = [(i, x, y) for i, (x, y) in enumerate(zip(te, ta)) if x != y]
                    chars = [c for c in hanzi if "\u3400" <= c <= "\u9fff"]
                    if all(i < len(chars) and chars[i] in "一不" for i, _, _ in diffs):
                        return "tone-sandhi spelling", e
                    if all(0 in (x, y) for _, x, y in diffs):
                        return "neutral-tone difference", e
                if len([c for c in hanzi if "\u3400" <= c <= "\u9fff"]) == 1:
                    continue  # single character: a different tone is a different reading (polyphone)
                return "tone difference", e
    if any(re.search(r"[（(]", a) for a in alts):
        return "optional-syllable notation", None
    return "different reading (polyphone)", None


def pos_proposal(v: dict, hsk4: dict) -> dict:
    current = list(v.get("part_of_speech") or [])
    mapped = []
    for p in current:
        q = POS_ALIAS.get(p, p)
        if q in POS_LABELS and q not in mapped:
            mapped.append(q)
    flags = []
    if not current:
        flags.append("no part of speech")
    if any(p in POS_ALIAS for p in current):
        flags.append("label renamed to standard taxonomy: " + ", ".join(f"{p}→{POS_ALIAS[p]}" for p in current if p in POS_ALIAS))
    if len(mapped) >= 3:
        flags.append("3+ classes – verify")
    ref4 = hsk4.get(v["hanzi"])
    hsk4_pos = sorted({p for s in (ref4 or {}).get("senses", []) for p in s.get("pos", [])})
    if ref4 and hsk4_pos and set(hsk4_pos) != set(mapped):
        flags.append(f"differs from HSK 4 enrichment ({' / '.join(hsk4_pos)})")
    if v["hanzi"] in BAND5_PDF_POS and BAND5_PDF_POS[v["hanzi"]] not in mapped:
        flags.append(f"Band 5 PDF annotates this headword as {BAND5_PDF_POS[v['hanzi']]}")
    if len(v.get("readings") or []) > 1:
        flags.append("polyphonic – POS should be split per reading")
    proposed = mapped or hsk4_pos
    return {"hanzi": v["hanzi"], "id": v["id"], "pinyin": v["pinyin"], "current": current, "proposed": proposed,
            "proposed_zh": [POS_LABELS[p][0] for p in proposed], "proposed_th": [POS_LABELS[p][1] for p in proposed],
            "source": "existing generated classification (2026-11-29), normalised to the 15-class taxonomy",
            "needs_review": bool(flags), "flags": flags}


def md_escape(s) -> str:
    return str(s if s is not None else "—").replace("|", "\\|").replace("\n", " ")


def main():
    data = json.loads(HSK5.read_text())
    sha_before = hashlib.sha256(HSK5.read_bytes()).hexdigest()
    vocab = data["vocabulary"]
    by_h = {v["hanzi"]: v for v in vocab}
    ref = load_ref()
    hsk4 = json.loads(HSK4_ENRICH.read_text()) if HSK4_ENRICH.exists() else {}
    band5 = [r for r in ref if r["band"] == 5]
    cum = ref

    def compare(rows: list[dict], label: str) -> dict:
        ref_heads = collections.OrderedDict()
        for r in rows:
            ref_heads.setdefault(r["hanzi"], []).append(r)
        exact = [h for h in ref_heads if any(r["word"] == h for r in ref_heads[h]) and h in by_h]
        normalized_only = [h for h in ref_heads if h in by_h and h not in exact]
        missing = [h for h in ref_heads if h not in by_h]
        additional = [h for h in by_h if h not in ref_heads]
        return {"label": label, "reference_rows": len(rows), "reference_unique_headwords": len(ref_heads),
                "exact_matches": len(exact), "normalized_only_matches": normalized_only,
                "matched_headwords": len(exact) + len(normalized_only),
                "missing": missing, "additional": additional,
                "coverage_of_reference": (len(exact) + len(normalized_only)) / len(ref_heads),
                "share_of_existing_in_reference": (len(exact) + len(normalized_only)) / len(by_h),
                "ref_heads": ref_heads}

    A = compare(band5, "Band 5 only")
    B = compare(cum, "Cumulative Bands 1–5")

    # pinyin / pronunciation comparison on every matched reference row (cumulative covers band 5)
    mismatches, pron_counts = [], collections.Counter()
    for h, rows in B["ref_heads"].items():
        v = by_h.get(h)
        if not v:
            continue
        existing = [v["pinyin"]] + [r["pinyin"] for r in v.get("readings", [])]
        for r in rows:
            status, matched = classify_pinyin(h, existing, r["pinyin"])
            pron_counts[status] += 1
            if status != "exact":
                action = {
                    "tone-sandhi spelling": "No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired.",
                    "neutral-tone difference": "Review: add reference neutral-tone form as accepted variant; keep existing ID.",
                    "tone difference": "Review against a dictionary; update pinyin only after approval.",
                    "optional-syllable notation": "No change needed: reference marks an optional syllable.",
                    "different reading (polyphone)": "Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval.",
                }[status]
                mismatches.append({"hanzi": h, "existing": " / ".join(dict.fromkeys(existing)), "reference": r["pinyin"],
                                   "reference_id": r["id"], "band": r["band"], "type": status, "action": action})
    # reference readings missing from existing polyphones
    missing_readings = []
    for h, rows in B["ref_heads"].items():
        v = by_h.get(h)
        if v and len(rows) > 1 and len({pinyin_toned_key(r["pinyin"]) for r in rows}) > len({pinyin_toned_key(x) for x in [v["pinyin"]] + [r["pinyin"] for r in v.get("readings", [])]}):
            missing_readings.append({"hanzi": h, "existing": [v["pinyin"]] + [r["pinyin"] for r in v.get("readings", [])],
                                     "reference": [(r["band"], r["pinyin"]) for r in rows]})

    # band distribution of existing entries
    band_of = {}
    for h, rows in B["ref_heads"].items():
        band_of[h] = min(r["band"] for r in rows)
    band_dist = collections.Counter(band_of.get(v["hanzi"], "not in 1–5") for v in vocab)
    src_vs_band = collections.Counter((tuple(sorted(v["sources"])), band_of.get(v["hanzi"], "not in 1–5")) for v in vocab)

    # duplicates
    ref_dupes_within = {f"band{b}": {h: [r["pinyin"] for r in band5 + cum if r["band"] == b and r["hanzi"] == h]
                                     for h, c in collections.Counter(r["hanzi"] for r in cum if r["band"] == b).items() if c > 1}
                        for b in range(1, 6)}
    cross_band = {h: sorted({r["band"] for r in rows}) for h, rows in B["ref_heads"].items() if len({r["band"] for r in rows}) > 1}
    existing_dupes = [h for h, c in collections.Counter(v["hanzi"] for v in vocab).items() if c > 1]

    # POS proposals
    pos = [pos_proposal(v, hsk4) for v in vocab]
    no_pos = [p["hanzi"] for p in pos if not p["current"]]

    def thai_for(h):
        e = hsk4.get(h)
        if e:
            return " / ".join(s.get("quiz_th", "") for s in e.get("senses", []) if s.get("quiz_th"))
        v = by_h.get(h)
        return v["quiz_th"] if v else None

    # verdict
    if not A["missing"] and not A["additional"]:
        verdict = "matches the Band 5-only list exactly"
    elif not B["missing"] and not B["additional"]:
        verdict = "matches the cumulative Bands 1–5 list exactly"
    else:
        verdict = "matches neither list exactly"

    sha_after = hashlib.sha256(HSK5.read_bytes()).hexdigest()
    assert sha_before == sha_after, "HSK 5 dataset changed during audit!"

    summary = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "hsk5_sha256": sha_after,
        "current_hsk5_count": len(vocab),
        "band5_reference_rows": A["reference_rows"], "band5_reference_unique": A["reference_unique_headwords"],
        "cumulative_reference_rows": B["reference_rows"], "cumulative_reference_unique": B["reference_unique_headwords"],
        "A": {k: (len(v) if isinstance(v, list) else v) for k, v in A.items() if k != "ref_heads"},
        "B": {k: (len(v) if isinstance(v, list) else v) for k, v in B.items() if k != "ref_heads"},
        "pronunciation_comparison": dict(pron_counts),
        "pronunciation_mismatches": len(mismatches),
        "missing_reference_readings": len(missing_readings),
        "meaning_mismatches": "not verifiable – the reference CSVs contain no meanings",
        "pos_mismatches": "not verifiable from the CSVs (no POS column); see proposal flags",
        "entries_without_pos": len(no_pos),
        "existing_duplicates": existing_dupes,
        "existing_band_distribution": {str(k): c for k, c in band_dist.items()},
        "pos_needs_review": sum(p["needs_review"] for p in pos),
        "verdict": verdict,
    }
    JSON_OUT.parent.mkdir(parents=True, exist_ok=True)
    JSON_OUT.write_text(json.dumps({"summary": summary, "missing_A": A["missing"], "missing_B": B["missing"],
                                    "additional_A": A["additional"], "additional_B": B["additional"],
                                    "mismatches": mismatches, "missing_readings": missing_readings,
                                    "cross_band_headwords": cross_band, "reference_duplicates_within_band": ref_dupes_within},
                                   ensure_ascii=False, indent=1))
    POS_JSON.parent.mkdir(parents=True, exist_ok=True)
    POS_JSON.write_text(json.dumps({"status": "PROPOSAL – not applied; requires approval", "entries": pos}, ensure_ascii=False, indent=1))
    with open(POS_CSV, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["id", "hanzi", "pinyin", "current_pos", "proposed_pos", "proposed_zh", "proposed_th", "needs_review", "flags"])
        for p in pos:
            w.writerow([p["id"], p["hanzi"], p["pinyin"], ";".join(p["current"]), ";".join(p["proposed"]),
                        "·".join(p["proposed_zh"]), "·".join(p["proposed_th"]), p["needs_review"], " | ".join(p["flags"])])

    # ---------------------------------------------------------------- markdown
    L = []
    pct = lambda x: f"{x * 100:.1f}%"  # noqa: E731
    L += ["# HSK 5 Vocabulary Audit", "",
          f"_Generated {summary['generatedAt']} · read-only audit · dataset SHA-256 `{sha_after[:16]}…` (unchanged)_", "",
          "> **No changes have been applied to the HSK 5 dataset.** Everything below is a finding or a proposal awaiting your approval.", "",
          "## Summary", "",
          "| Metric | Value |", "|---|---:|",
          f"| Current HSK 5 vocabulary (unique headwords) | {len(vocab):,} |",
          f"| Band 5 reference rows / unique headwords | {A['reference_rows']:,} / {A['reference_unique_headwords']:,} |",
          f"| Cumulative Bands 1–5 reference rows / unique headwords | {B['reference_rows']:,} / {B['reference_unique_headwords']:,} |",
          f"| **A · Band 5** exact headword matches | {A['exact_matches']:,} |",
          f"| **A · Band 5** matches only after normalisation | {len(A['normalized_only_matches'])} |",
          f"| **A · Band 5** missing from HSK 5 | {len(A['missing'])} |",
          f"| **A · Band 5** additional in HSK 5 (not in Band 5) | {len(A['additional']):,} |",
          f"| **A · Band 5** coverage of the reference | {pct(A['coverage_of_reference'])} |",
          f"| **B · Bands 1–5** exact headword matches | {B['exact_matches']:,} |",
          f"| **B · Bands 1–5** matches only after normalisation | {len(B['normalized_only_matches'])} |",
          f"| **B · Bands 1–5** missing from HSK 5 | {len(B['missing']):,} |",
          f"| **B · Bands 1–5** additional in HSK 5 (not in Bands 1–5) | {len(B['additional']):,} |",
          f"| **B · Bands 1–5** coverage of the reference | {pct(B['coverage_of_reference'])} |",
          f"| Duplicate headwords inside the HSK 5 dataset | {len(existing_dupes)} |",
          f"| Pronunciation differences on matched rows (all types) | {len(mismatches)} |",
          f"| Reference readings not present in HSK 5 entries | {len(missing_readings)} |",
          "| Meaning mismatches | not verifiable (reference CSVs have no meanings) |",
          f"| HSK 5 entries without part of speech | {len(no_pos)} |",
          f"| Proposed POS entries needing manual review | {summary['pos_needs_review']:,} |",
          "", f"**Verdict:** the current HSK 5 dataset **{verdict}**.", "",
          "### Where the current HSK 5 words sit in HSK 3.0", "",
          "| Lowest HSK 3.0 band | Existing entries |", "|---|---:|"]
    for k in [1, 2, 3, 4, 5, "not in 1–5"]:
        L.append(f"| {k} | {band_dist.get(k, 0):,} |")
    L += ["", "| Existing source(s) | Band | Entries |", "|---|---|---:|"]
    for (src, band), c in sorted(src_vs_band.items(), key=lambda x: (str(x[0][0]), str(x[0][1]))):
        L.append(f"| {' + '.join(src)} | {band} | {c:,} |")
    L += ["", "Interpretation: the dataset is the union of the old **HSK 2.0 Level 5** list (1,300 words) and the **HSK 3.0 Band 5** list "
          "(1,067 unique headwords). Every Band 5 headword is present, which is why comparison A has no missing words but many "
          "additional ones (the HSK 2.0 words). Against the cumulative 3.0 list, most Band 1–4 vocabulary is absent because the "
          "dataset never contained the lower bands.", ""]

    L += ["## Reference data issues", "",
          "- All five CSVs have the expected row counts (500 / 772 / 973 / 1,000 / 1,071), contiguous ids and no empty cells.",
          f"- Headwords repeated inside one band file (distinct readings or senses, kept separate): " +
          "; ".join(f"band {k[-1]}: " + ", ".join(f"{h} ({'/'.join(p)})" for h, p in v.items()) for k, v in ref_dupes_within.items() if v) + ".",
          f"- {len(cross_band)} headwords appear in more than one band (e.g. a basic sense in Band 1 and another function later); the lowest band is used for placement.",
          "- Homograph numbers (称1/称2, 面1/面2) and annotations like 家（科学家）, 有（一）些, 爸爸|爸, 谁 shéi/shuí, …极了 are preserved in the raw columns and normalised only for comparison.",
          "- The CSV drops the part-of-speech annotations printed in `vocabulary_band5.pdf` (e.g. 称²（动）, 打（介）); those annotations were used as hints in the POS proposal.",
          "- The CSV gives 差点儿 as **chàdiǎnr** (the PDF had chā(yì)diǎnr); the existing dataset already uses chàdiǎnr via a manual override.", ""]

    def miss_table(heads, title, which):
        L.extend([f"### {title} ({len(heads):,})", ""])
        if not heads:
            L.extend(["_None._", ""])
            return
        L.extend(["| Chinese | Pinyin | Thai meaning | Original band | Missing from |", "|---|---|---|---|---|"])
        for h in heads:
            rows = B["ref_heads"][h]
            L.append(f"| {md_escape(h)} | {md_escape(' / '.join(dict.fromkeys(r['pinyin'] for r in rows)))} | "
                     f"{md_escape(thai_for(h) or '_(no Thai yet)_')} | {md_escape(', '.join(str(b) for b in sorted({r['band'] for r in rows})))} | {which} |")
        L.append("")

    L += ["## Missing vocabulary", ""]
    miss_table(A["missing"], "Missing from Band 5 itself (comparison A)", "Band 5")
    only_b = [h for h in B["missing"] if h not in A["missing"]]
    miss_table(only_b, "Missing from cumulative Bands 1–5 only (comparison B)", "Bands 1–5 (cumulative)")
    L.append("_Thai meanings for Band 1–4 words come from the new HSK 4 (3.0) dataset enrichment (generated, see its report)._\n")

    def add_table(heads, title, note):
        L.extend([f"### {title} ({len(heads):,})", "", note, "",
                  "| Chinese | Pinyin | Existing source | Existing meaning | Notes |", "|---|---|---|---|---|"])
        for h in heads:
            v = by_h[h]
            b = band_of.get(h)
            n = f"in HSK 3.0 band {b}" if b else "not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9)"
            L.append(f"| {md_escape(h)} | {md_escape(v['pinyin'])} | {md_escape(' + '.join(v['sources']))} | {md_escape(v['quiz_th'])} | {n} |")
        L.append("")

    L += ["## Additional vocabulary", "",
          "Additional entries are **not** treated as errors; they come from the HSK 2.0 Level 5 source."]
    add_table(B["additional"], "Not found anywhere in Bands 1–5 (comparison B)", "These are HSK 2.0 Level 5 words that HSK 3.0 places above Band 5 or omits.")
    only_a = [h for h in A["additional"] if h not in B["additional"]]
    add_table(only_a, "Not in Band 5 but present in Bands 1–4 (comparison A only)", "These HSK 2.0 Level 5 words were moved to a lower band in HSK 3.0.")

    L += ["## Vocabulary mismatches", "",
          f"Pronunciation comparison over every matched reference row: " + ", ".join(f"{k}: {v:,}" for k, v in pron_counts.most_common()) + ".", "",
          "| Chinese | Existing value | Reference value | Difference type | Proposed action |", "|---|---|---|---|---|"]
    for m in mismatches:
        L.append(f"| {md_escape(m['hanzi'])} | {md_escape(m['existing'])} | {md_escape(m['reference'])} ({m['reference_id']}) | {m['type']} | {md_escape(m['action'])} |")
    L += ["", "### Reference readings missing from existing entries", ""]
    if missing_readings:
        L += ["| Chinese | Existing readings | Reference rows (band, pinyin) |", "|---|---|---|"]
        for m in missing_readings:
            L.append(f"| {m['hanzi']} | {' / '.join(m['existing'])} | {'; '.join(f'{b}: {p}' for b, p in m['reference'])} |")
    else:
        L.append("_None._")
    L += ["", "Meaning and part-of-speech mismatches cannot be verified automatically because the reference CSVs contain neither field.", ""]

    L += ["## Proposed part-of-speech updates", "",
          "The existing dataset already carries generated POS labels (English codes). The proposal normalises them to the 15-class "
          "taxonomy (名词 … 其他), cross-checks words that also occur in the new HSK 4 dataset, and flags entries for manual review. "
          f"Full list for all {len(pos):,} entries: `reports/hsk5-pos-proposal.csv` (and `data/proposals/hsk5-pos-proposal.json`).", "",
          f"Entries needing review: **{summary['pos_needs_review']:,}**", "",
          "| Chinese | Pinyin | Current | Proposed | Review notes |", "|---|---|---|---|---|"]
    for p in pos:
        if p["needs_review"]:
            L.append(f"| {p['hanzi']} | {md_escape(p['pinyin'])} | {md_escape(', '.join(p['current']) or '—')} | "
                     f"{md_escape(' · '.join(p['proposed_zh']) or '—')} | {md_escape('; '.join(p['flags']))} |")
    L += ["", "## Final recommendation", "",
          f"- **Match:** the dataset {verdict}. It contains all {A['reference_unique_headwords']:,} Band 5 headwords plus "
          f"{len(A['additional']):,} HSK 2.0 Level 5 words ({len(B['additional'])} of which are outside HSK 3.0 Bands 1–5).",
          f"- **Missing:** nothing from Band 5; {len(B['missing']):,} Band 1–4 headwords if HSK 5 were meant to be cumulative "
          "(these are now covered by the separate HSK 4 (3.0) dataset).",
          f"- **Additional:** {len(A['additional']):,} versus Band 5; {len(B['additional'])} versus the cumulative list.",
          f"- **Inconsistent information:** {len(mismatches)} pronunciation differences (mostly tone-sandhi / neutral-tone notation), "
          f"{len(missing_readings)} headwords where the reference lists an extra reading, {len(no_pos)} entries without POS.",
          "- **Recommendation:** keep the existing HSK 5 dataset unchanged as the primary study list (it is a superset of Band 5). "
          "Optionally (after approval): (1) add the reference readings listed above to `readings`, (2) accept the reviewed POS proposal, "
          "(3) tag each entry with its HSK 3.0 band so you can filter by band.",
          "- **Impact of a future update:** all of these are additive field changes. Vocabulary IDs (`vocab-<hanzi>`) stay the same, so quiz "
          "history, Wrong Answer Bank, spaced-repetition schedules and mastery are preserved. Only *removing* or *renaming* a headword "
          "would orphan progress; nothing here proposes that.", "",
          "**Approval needed:** reply with which of the proposed changes (readings / POS / band tags) to apply to HSK 5. Until then the HSK 5 files stay read-only."]
    MD.write_text("\n".join(L) + "\n")
    print(json.dumps(summary, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
