#!/usr/bin/env python3
"""Merge the extracted HSK 5 (primary) and Band 5 (supplementary) vocabulary.

Inputs:
  data/intermediate/hsk5_raw.json, data/intermediate/band5_raw.json  (extract_vocabulary.py)
  data/translations/enrichment.json      generated Thai glosses / example translations (build_translations.py)
  data/overrides.json                    optional  manual corrections, see README

Outputs:
  public/data/vocabulary.json
  data/intermediate/merge_log.json   (per-headword decisions, consumed by validate_vocabulary.py)

Rules (from the project spec):
  * HSK 5 is the source of truth: on overlap its pinyin/meanings/examples are kept.
  * Band 5 contributes only source membership and *additional readings* on overlap.
  * Band-only words are added with original pinyin + English; Thai comes from the
    translations file and is marked thai_generated=true.
  * Polyphonic headwords keep every reading under one headword in `readings`.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from enrich import apply_enrichment  # noqa: E402
from vocab_common import (display_pinyin, normalize_headword, pinyin_key,  # noqa: E402
                          pinyin_toned_key, segment_pinyin, split_en, split_th)

ROOT = Path(__file__).resolve().parent.parent
INTER = ROOT / "data" / "intermediate"
TRANS = ROOT / "data" / "translations"
OUT = ROOT / "public" / "data" / "vocabulary.json"

SANDHI_CHARS = {"一", "不"}


def load(p: Path, default):
    return json.loads(p.read_text()) if p.exists() else default


def make_id(hanzi: str) -> str:
    # Stable: derived from the headword only, never from list position.
    return f"vocab-{hanzi}"


def is_sandhi_only(hanzi: str, a: str, b: str) -> bool:
    """True when two readings differ only by tone sandhi on 一/不 (yī→yí, bù→bú)."""
    if pinyin_key(a) != pinyin_key(b):
        return False
    sa, sb = segment_pinyin(a), segment_pinyin(b)
    chars = [c for c in hanzi if "㐀" <= c <= "鿿"]
    if not sa or not sb or len(sa) != len(sb) or len(sa) != len(chars):
        return False
    ta = _syllable_tones(a)
    tb = _syllable_tones(b)
    if len(ta) != len(chars) or len(tb) != len(chars):
        return False
    return all(x == y or c in SANDHI_CHARS for c, x, y in zip(chars, ta, tb))


def is_neutral_tone_variant(a: str, b: str) -> bool:
    """True when readings differ only because some syllables are neutral tone in one of them
    (biānjí vs biānji). Such variants are not separate readings for quiz purposes."""
    if pinyin_key(a) != pinyin_key(b):
        return False
    ta, tb = _syllable_tones(a), _syllable_tones(b)
    return len(ta) == len(tb) and all(x == y or 0 in (x, y) for x, y in zip(ta, tb))


def _syllable_tones(p: str) -> list[int]:
    from vocab_common import _TONED  # local import keeps the public API small
    tones = []
    for syl in re.split(r"[\s'’]+", p):
        seg = segment_pinyin(syl) or []
        # distribute tone marks across segmented syllables in order
        marks = [(_TONED[c][1]) for c in syl if c in _TONED]
        for i, _ in enumerate(seg):
            tones.append(marks[i] if i < len(marks) else 0)
    return tones


def hsk_meanings(entry: dict) -> tuple[list[str], list[str]]:
    en, th = [], []
    for s in entry["senses"]:
        if s["en"]:
            en.append(s["en"])
        if s["th"]:
            for t in split_th(s["th"]):
                if t not in th:
                    th.append(t)
    return en, th


def hsk_examples(entry: dict, trans: dict) -> list[dict]:
    translated = {x["chinese"]: x for x in trans.get(entry["hanzi"], [])}
    out = []
    for raw in entry["examples_raw"]:
        if raw.strip() in {"-", "—", ""}:
            continue
        zh = raw.replace("～", entry["hanzi"]).replace("~", entry["hanzi"])
        t = translated.get(zh, {})
        out.append({"chinese": zh, "pinyin": t.get("pinyin"), "thai": t.get("thai"),
                    "thai_generated": bool(t.get("thai"))})
    return out


def main():
    hsk = load(INTER / "hsk5_raw.json", None)
    band = load(INTER / "band5_raw.json", None)
    if hsk is None or band is None:
        sys.exit("Run scripts/extract_vocabulary.py first.")
    band_thai: dict = {}  # Band-5 Thai now arrives through enrichment.json
    ex_trans: dict = {}
    enrichment = load(TRANS / "enrichment.json", {})
    overrides = load(ROOT / "data" / "overrides.json", {})

    log = {"hsk_entries": [], "band_entries": [], "decisions": []}
    vocab: dict[str, dict] = {}

    # ---- primary source -------------------------------------------------- #
    for e in hsk["entries"]:
        hw = normalize_headword(e["hanzi"])
        hanzi = hw["hanzi"]
        en, th = hsk_meanings(e)
        log["hsk_entries"].append({"no": e["no"], "raw": e["hanzi_raw"], "hanzi": hanzi,
                                   "pinyin": e["pinyin_raw"], "has_thai": bool(th),
                                   "n_examples": len(e["examples_raw"])})
        if hanzi in vocab:  # duplicate inside the primary file
            log["decisions"].append({"type": "hsk_internal_duplicate", "hanzi": hanzi, "no": e["no"]})
            v = vocab[hanzi]
            v["source_refs"]["HSK5"].append(e["no"])
            _add_reading(v, display_pinyin(e["pinyin_raw"]), en, th, "HSK5", e["no"])
            continue
        vocab[hanzi] = {
            "id": make_id(hanzi),
            "hanzi": hanzi,
            "traditional": e["traditional"],
            "pinyin": display_pinyin(e["pinyin_raw"]),
            "meaning_th": th,
            "meaning_en": en,
            "part_of_speech": [],
            "level": "HSK5",
            "sources": ["HSK5"],
            "primary_source": "HSK5",
            "source_refs": {"HSK5": [e["no"]]},
            "tags": [],
            "examples": hsk_examples(e, ex_trans),
            "readings": [],
            "variants": [],
            "notes": [],
            "thai_generated": False,
        }

    # ---- supplementary source ------------------------------------------- #
    for e in band["entries"]:
        hw = normalize_headword(e["hanzi_raw"])
        hanzi = hw["hanzi"]
        pinyin = display_pinyin(re.sub(r"\s*[（(].*?[）)]\s*", "", e["pinyin_raw"]) if hw["note"] else e["pinyin_raw"])
        en = split_en(e["english_raw"])
        log["band_entries"].append({"no": e["no"], "raw": e["hanzi_raw"], "hanzi": hanzi, "pinyin": e["pinyin_raw"],
                                    "normalized": hw["hanzi"] != e["hanzi_raw"], "pos": hw["pos"],
                                    "homograph": hw["homograph"]})
        if hanzi in vocab:
            v = vocab[hanzi]
            if "BAND5" not in v["sources"]:
                v["sources"].append("BAND5")
                v["source_refs"]["BAND5"] = []
            v["source_refs"]["BAND5"].append(e["no"])
            for p in hw["pos"]:
                if p not in v["part_of_speech"]:
                    v["part_of_speech"].append(p)
            for var in hw["variants"]:
                if var not in v["variants"]:
                    v["variants"].append(var)
            if hw["note"]:
                v["notes"].append(f"BAND5 usage note: {hw['note']}")
            same = pinyin_toned_key(pinyin) == pinyin_toned_key(v["pinyin"])
            sandhi = not same and is_sandhi_only(hanzi, pinyin, v["pinyin"])
            neutral = not same and not sandhi and is_neutral_tone_variant(pinyin, v["pinyin"])
            primary_is_hsk = v["primary_source"] == "HSK5"
            if same or sandhi:
                if sandhi:
                    log["decisions"].append({"type": "tone_sandhi_variant", "hanzi": hanzi,
                                             "kept": v["pinyin"], "band": pinyin})
                if not primary_is_hsk:  # band-internal repeated reading: merge English
                    for m in en:
                        if m not in v["meaning_en"]:
                            v["meaning_en"].append(m)
            elif neutral:
                log["decisions"].append({"type": "neutral_tone_variant", "hanzi": hanzi,
                                         "kept": v["pinyin"], "band": pinyin})
                for m in en:
                    if m not in v["meaning_en"]:
                        v["meaning_en"].append(m)
            elif segment_pinyin(pinyin) is None:
                log["decisions"].append({"type": "invalid_band_pinyin_ignored", "hanzi": hanzi,
                                         "band": e["pinyin_raw"], "kept": v["pinyin"]})
            else:
                # genuinely different reading → polyphonic headword
                th_r = band_thai.get(hanzi, {}).get("readings", {}).get(pinyin, [])
                _add_reading(v, pinyin, en, th_r, "BAND5", e["no"], generated=bool(th_r))
                log["decisions"].append({"type": "additional_reading", "hanzi": hanzi,
                                         "primary": v["pinyin"], "added": pinyin, "from": "BAND5"})
            continue
        t = band_thai.get(hanzi, {})
        vocab[hanzi] = {
            "id": make_id(hanzi),
            "hanzi": hanzi,
            "traditional": None,
            "pinyin": pinyin,
            "meaning_th": t.get("meaning_th", []),
            "meaning_en": en,
            "part_of_speech": list(hw["pos"]),
            "level": "HSK5",
            "sources": ["BAND5"],
            "primary_source": "BAND5",
            "source_refs": {"BAND5": [e["no"]]},
            "tags": [],
            "examples": t.get("examples", []),
            "readings": [],
            "variants": list(hw["variants"]),
            "notes": [f"BAND5 usage note: {hw['note']}"] if hw["note"] else [],
            "thai_generated": bool(t.get("meaning_th")),
        }

    # ---- manual overrides (never touch ids) ------------------------------ #
    for hanzi, patch in overrides.items():
        if hanzi.startswith("_"):
            continue
        if hanzi in vocab:
            patch = {k: v for k, v in patch.items() if k != "id"}
            for pinyin_key_, rp in patch.pop("reading_patches", {}).items():
                for r in vocab[hanzi]["readings"]:
                    if pinyin_toned_key(r["pinyin"]) == pinyin_toned_key(pinyin_key_):
                        r.update(rp)
            vocab[hanzi].update(patch)
            log["decisions"].append({"type": "manual_override", "hanzi": hanzi, "fields": list(patch)})

    # enrichment after overrides so corrected pinyin drives example pinyin; overrides win again below
    apply_enrichment(vocab, enrichment, log)
    for hanzi, patch in overrides.items():
        if not hanzi.startswith("_") and hanzi in vocab:
            for k in ("quiz_th", "meaning_th", "part_of_speech", "category"):
                if k in patch:
                    vocab[hanzi][k] = patch[k]

    entries = sorted(vocab.values(), key=lambda v: (v["primary_source"] != "HSK5",
                                                    min(min(r) for r in v["source_refs"].values())))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    # compact: this file is downloaded by the app
    OUT.write_text(json.dumps({"schemaVersion": 1, "count": len(entries), "vocabulary": entries},
                              ensure_ascii=False, separators=(",", ":")))
    (INTER / "merge_log.json").write_text(json.dumps(log, ensure_ascii=False, indent=1))
    print(f"Wrote {len(entries)} unique headwords → {OUT.relative_to(ROOT)}")


def _add_reading(v: dict, pinyin: str, en: list[str], th: list[str], source: str, no: int,
                 generated: bool = False):
    if not v["readings"]:  # seed with the primary reading so every reading is explicit
        v["readings"].append({"pinyin": v["pinyin"], "meaning_en": v["meaning_en"],
                              "meaning_th": v["meaning_th"], "source": v["primary_source"],
                              "source_no": v["source_refs"][v["primary_source"]][0],
                              "thai_generated": v["thai_generated"]})
    for r in v["readings"]:
        if pinyin_toned_key(r["pinyin"]) == pinyin_toned_key(pinyin):
            r["meaning_en"] += [m for m in en if m not in r["meaning_en"]]
            return
    v["readings"].append({"pinyin": pinyin, "meaning_en": en, "meaning_th": th, "source": source,
                          "source_no": no, "thai_generated": generated})


if __name__ == "__main__":
    main()
