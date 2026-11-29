#!/usr/bin/env python3
"""Extract raw vocabulary entries from the two source PDFs.

Outputs (in data/intermediate/):
  hsk5_raw.json   – every numbered entry of "HSK 5 生词.pdf"
  band5_raw.json  – every numbered entry of "vocabulary_band5.pdf"

Extraction is layout-based (span x/y positions from PyMuPDF), not text-stream
based, because the PDFs are multi-column tables.

Usage:
  python scripts/extract_vocabulary.py [--hsk PATH] [--band PATH] [--out DIR]
"""
from __future__ import annotations

import argparse
import json
import re
import unicodedata
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_HSK = ROOT / "source-pdfs" / "HSK 5 生词.pdf"
DEFAULT_BAND = ROOT / "source-pdfs" / "vocabulary_band5.pdf"
DEFAULT_OUT = ROOT / "data" / "intermediate"

THAI_FONTS = {"Tahoma", "AngsanaNew"}
# iOS markup annotations the user drew on the PDF – not part of the content.
IGNORED_FONT_PREFIXES = (".SFUI",)
THAI_RE = re.compile(r"[฀-๿]")


# --------------------------------------------------------------------------- #
# Thai glyph repair
# --------------------------------------------------------------------------- #
def repair_thai(text: str) -> str:
    """The HSK PDF's Thai font subset maps 'า' (U+0E32) to '#' or ','.

    Sara Am (ำ) is emitted as 'ำ' followed by the bogus glyph, and when a tone
    mark follows Sara Am it appears as 'ำ' + tone + bogus glyph.  Only call
    this on spans rendered in a Thai font: real commas live in Latin spans.
    """
    text = re.sub(r"ำ([่-๋])[#,]", r"\1ำ", text)  # ำ้# -> ้ำ
    text = re.sub(r"ำ[#,]", "ำ", text)
    text = re.sub(r"[#,]", "า", text)
    return text


def span_text(span: dict) -> str:
    return "".join(c["c"] for c in span["chars"])


def iter_spans(page):
    for block in page.get_text("rawdict")["blocks"]:
        for line in block.get("lines", []):
            for span in line["spans"]:
                if span["font"].startswith(IGNORED_FONT_PREFIXES):
                    continue
                text = span_text(span)
                if not text.strip():
                    continue
                if span["font"] in THAI_FONTS:
                    text = repair_thai(text)
                x0, y0, x1, y1 = span["bbox"]
                yield {"x": x0, "y": y0, "y1": y1, "font": span["font"], "text": text,
                       "page": page.number + 1}


def group_lines(spans: list[dict], tol: float = 3.0) -> list[str]:
    """Merge spans into visual lines (same y within tol), left→right."""
    spans = sorted(spans, key=lambda s: (s["y"], s["x"]))
    lines: list[list[dict]] = []
    for s in spans:
        if lines and abs(lines[-1][0]["y"] - s["y"]) <= tol:
            lines[-1].append(s)
        else:
            lines.append([s])
    out = []
    for ln in lines:
        ln.sort(key=lambda s: s["x"])
        out.append(clean_ws("".join(s["text"] for s in ln)))
    return [l for l in out if l]


def clean_ws(s: str) -> str:
    s = unicodedata.normalize("NFC", s).replace("\xa0", " ")
    return re.sub(r"[ \t]+", " ", s).strip()


# --------------------------------------------------------------------------- #
# HSK 5 生词.pdf
# --------------------------------------------------------------------------- #
# Column boundaries (PDF points) measured from the document.
HSK_COL_NUM = (0, 60)
HSK_COL_HANZI = (60, 150)
HSK_COL_PINYIN = (150, 225)
HSK_COL_MEANING = (225, 525)
HSK_COL_EXAMPLE = (525, 760)
HSK_PAGE_FOOTER_X = 760

SENTENCE_END = tuple("。！？!?…”」』）)")


def in_col(span, col):
    return col[0] <= span["x"] < col[1]


def split_thai_english(sense: str) -> tuple[str, str]:
    """Split one numbered sense into (english, thai).

    Thai always follows the English gloss; Chinese chars embedded inside the
    Thai gloss (e.g. 'ตรงข้ามกับ厚') stay with the Thai part.
    """
    m = THAI_RE.search(sense)
    if not m:
        return sense.strip(), ""
    # back up over an opening bracket that belongs to the Thai part: "baby (ใช้..."
    i = m.start()
    while i > 0 and sense[i - 1] in " (（[【":
        i -= 1
    eng = sense[:i].strip()
    thai = sense[i:].strip()
    return eng, thai


SENSE_RE = re.compile(r"(?:^|(?<=\s))(\d{1,2})\.\s")


def join_meaning_lines(lines: list[str]) -> str:
    """Join wrapped lines; Thai has no inter-word spaces, so Thai→Thai wraps join directly."""
    text = ""
    for ln in lines:
        if text and THAI_RE.match(text[-1]) and THAI_RE.match(ln[0]):
            text += ln
        else:
            text = f"{text} {ln}" if text else ln
    return text


def parse_senses(meaning_lines: list[str]) -> list[dict]:
    text = join_meaning_lines(meaning_lines)
    parts = SENSE_RE.split(text)
    senses = []
    # parts = [prefix, n1, body1, n2, body2, ...]
    prefix = parts[0].strip()
    if prefix:
        senses.append({"n": 0, "raw": prefix})
    for n, body in zip(parts[1::2], parts[2::2]):
        senses.append({"n": int(n), "raw": body.strip()})
    for s in senses:
        s["en"], s["th"] = split_thai_english(s["raw"])
    return senses


def join_examples(lines: list[str]) -> list[str]:
    out: list[str] = []
    buf = ""
    for ln in lines:
        buf += ln
        if buf.endswith(SENTENCE_END):
            out.append(buf)
            buf = ""
    if buf:
        out.append(buf)
    return out


HANZI_TRAD_RE = re.compile(r"^(?P<simp>[^（(]+?)\s*(?:[（(](?P<trad>[^）)]+)[）)])?\s*$")


def extract_hsk(path: Path) -> tuple[list[dict], list[dict]]:
    doc = pymupdf.open(path)
    entries: list[dict] = []
    issues: list[dict] = []
    current = None
    carry: list[dict] = []

    def flush(entry, spans):
        cols = {k: [s for s in spans if in_col(s, c)] for k, c in {
            "hanzi": HSK_COL_HANZI, "pinyin": HSK_COL_PINYIN,
            "meaning": HSK_COL_MEANING, "example": HSK_COL_EXAMPLE}.items()}
        hanzi_raw = clean_ws("".join(s["text"] for s in sorted(cols["hanzi"], key=lambda s: (s["y"], s["x"]))))
        pinyin_raw = clean_ws(" ".join(group_lines(cols["pinyin"])))
        meaning_lines = group_lines(cols["meaning"])
        example_lines = group_lines(cols["example"])
        m = HANZI_TRAD_RE.match(hanzi_raw)
        entry.update({
            "hanzi_raw": hanzi_raw,
            "hanzi": clean_ws(m.group("simp")) if m else hanzi_raw,
            "traditional": clean_ws(m.group("trad")) if m and m.group("trad") else None,
            "pinyin_raw": pinyin_raw,
            "meaning_lines": meaning_lines,
            "senses": parse_senses(meaning_lines),
            "examples_raw": join_examples(example_lines),
        })

    for page in doc:
        spans = [s for s in iter_spans(page) if s["x"] < HSK_PAGE_FOOTER_X]
        if page.number == 0:
            # Drop the title/header rows above the first entry.
            first_num_y = min(s["y"] for s in spans if in_col(s, HSK_COL_NUM) and s["text"].strip().isdigit())
            spans = [s for s in spans if s["y"] >= first_num_y - 2]
        nums = sorted((s for s in spans if in_col(s, HSK_COL_NUM) and s["text"].strip().isdigit()),
                      key=lambda s: s["y"])
        # last page carries a colophon below the final entry (Thai notes, x≈28)
        if page.number == doc.page_count - 1:
            colophon = [s["y"] for s in spans if s["font"] == "AngsanaNew"]
            if colophon:
                spans = [s for s in spans if s["y"] < min(colophon) - 1]
        if nums:
            before = [s for s in spans if s["y"] < nums[0]["y"] - 2]
            if before and current is not None:
                carry.extend(before)  # continuation of previous page's entry
                issues.append({"type": "entry_spans_pages", "no": current["no"], "page": page.number + 1})
        bounds = [n["y"] - 2 for n in nums] + [1e9]
        for i, n in enumerate(nums):
            if current is not None:
                flush(current, carry)
                entries.append(current)
            current = {"no": int(n["text"]), "page": page.number + 1}
            carry = [s for s in spans if bounds[i] <= s["y"] < bounds[i + 1] and not in_col(s, HSK_COL_NUM)]
        if not nums and current is not None:
            carry.extend(spans)
    if current is not None:
        flush(current, carry)
        entries.append(current)
    return entries, issues


# --------------------------------------------------------------------------- #
# vocabulary_band5.pdf
# --------------------------------------------------------------------------- #
BAND_COL_NUM = (0, 95)
BAND_COL_HANZI = (95, 175)
BAND_COL_PINYIN = (175, 300)
BAND_COL_EN = (300, 1000)
CJK_RE = re.compile(r"[㐀-鿿豈-﫿（）()]")


def split_hanzi_pinyin(text: str) -> tuple[str, str]:
    """'差（一）点儿chā（yì）diǎnr' -> ('差（一）点儿', 'chā（yì）diǎnr')."""
    m = re.search(r"[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]", text)
    if not m:
        return text, ""
    i = m.start()
    # a bracket immediately before latin belongs to pinyin only if hanzi part has its own
    return text[:i].strip(), text[i:].strip()


def extract_band(path: Path) -> tuple[list[dict], list[dict]]:
    doc = pymupdf.open(path)
    entries, issues = [], []
    for page in doc:
        spans = list(iter_spans(page))
        nums = sorted((s for s in spans if in_col(s, BAND_COL_NUM) and s["text"].strip().isdigit()),
                      key=lambda s: s["y"])
        rows = {id(n): [] for n in nums}
        for s in spans:
            if in_col(s, BAND_COL_NUM):
                continue
            if not nums:
                issues.append({"type": "orphan_span", "page": page.number + 1, "text": s["text"]})
                continue
            # rows are vertically centred: assign to the number with nearest centre
            cy = (s["y"] + s["y1"]) / 2
            n = min(nums, key=lambda n: abs((n["y"] + n["y1"]) / 2 - cy))
            rows[id(n)].append(s)
        for n in nums:
            r = rows[id(n)]
            hz = [s for s in r if in_col(s, BAND_COL_HANZI)]
            py = [s for s in r if in_col(s, BAND_COL_PINYIN)]
            en = [s for s in r if in_col(s, BAND_COL_EN)]
            hanzi = clean_ws("".join(s["text"] for s in sorted(hz, key=lambda s: s["x"])))
            pinyin = clean_ws(" ".join(group_lines(py)))
            if hanzi and not pinyin:
                hanzi, pinyin = split_hanzi_pinyin(hanzi)
            english = clean_ws(" ".join(group_lines(en)))
            entries.append({"no": int(n["text"]), "page": page.number + 1,
                            "hanzi_raw": hanzi, "pinyin_raw": pinyin, "english_raw": english})
    return entries, issues


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hsk", type=Path, default=DEFAULT_HSK)
    ap.add_argument("--band", type=Path, default=DEFAULT_BAND)
    ap.add_argument("--out", type=Path, default=DEFAULT_OUT)
    a = ap.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    hsk, hsk_issues = extract_hsk(a.hsk)
    band, band_issues = extract_band(a.band)
    (a.out / "hsk5_raw.json").write_text(json.dumps(
        {"source": a.hsk.name, "entries": hsk, "issues": hsk_issues}, ensure_ascii=False, indent=1))
    (a.out / "band5_raw.json").write_text(json.dumps(
        {"source": a.band.name, "entries": band, "issues": band_issues}, ensure_ascii=False, indent=1))
    print(f"HSK5: {len(hsk)} entries, {len(hsk_issues)} extraction notes")
    print(f"BAND5: {len(band)} entries, {len(band_issues)} extraction notes")


if __name__ == "__main__":
    main()
