"""Shared normalisation helpers for the vocabulary pipeline."""
from __future__ import annotations

import re
import unicodedata

TONE_MARKS = {
    "a": "āáǎà", "e": "ēéěè", "i": "īíǐì", "o": "ōóǒò", "u": "ūúǔù", "ü": "ǖǘǚǜ",
}
_TONED = {c: (base, i + 1) for base, marks in TONE_MARKS.items() for i, c in enumerate(marks)}
_TONED.update({"ń": ("n", 2), "ň": ("n", 3), "ǹ": ("n", 4), "ḿ": ("m", 2)})

# Band-5 headword annotations: part of speech in brackets, superscript homograph numbers.
POS_ANNOT_RE = re.compile(r"[（(](动|形|副|介|名|量|代|连|助|叹|数)[）)]")
HOMOGRAPH_RE = re.compile(r"[¹²³⁴⁵⁶⁷⁸⁹⁰]|(?<=[㐀-鿿])\d+$")
POS_LABEL = {"动": "verb", "形": "adjective", "副": "adverb", "介": "preposition", "名": "noun",
             "量": "measure word", "代": "pronoun", "连": "conjunction", "助": "particle",
             "叹": "interjection", "数": "numeral"}


def nfc(s: str) -> str:
    return unicodedata.normalize("NFC", s)


def normalize_headword(raw: str) -> dict:
    """Split a raw headword into the bare simplified headword plus annotations.

    '称²（动）' -> {'hanzi': '称', 'homograph': 2, 'pos': ['verb'], ...}
    '差（一）点儿' -> {'hanzi': '差点儿', 'variants': ['差一点儿'], ...}
    '品（工艺品）' -> {'hanzi': '品', 'note': '工艺品', ...}
    """
    s = nfc(raw).replace("　", " ")
    s = re.sub(r"\s+", "", s)
    out: dict = {"raw": raw, "pos": [], "homograph": None, "variants": [], "note": None}
    for m in POS_ANNOT_RE.finditer(s):
        out["pos"].append(POS_LABEL[m.group(1)])
    s = POS_ANNOT_RE.sub("", s)
    hm = HOMOGRAPH_RE.search(s)
    if hm:
        out["homograph"] = int(unicodedata.digit(hm.group(0)[0], 0) or hm.group(0))
        s = HOMOGRAPH_RE.sub("", s)
    opt = re.fullmatch(r"(.+?)[（(]([㐀-鿿]+)[）)](.+)", s)
    if opt:  # optional infix: 差（一）点儿
        a, mid, b = opt.groups()
        out["variants"].append(a + mid + b)
        s = a + b
    note = re.fullmatch(r"([㐀-鿿]+)[（(]([㐀-鿿]+)[）)]", s)
    if note:  # usage note: 品（工艺品）
        s, out["note"] = note.group(1), note.group(2)
    out["hanzi"] = s
    return out


def strip_tones(p: str) -> str:
    return "".join(_TONED.get(c, (c, 0))[0] for c in nfc(p).lower())


def pinyin_key(p: str) -> str:
    """Tone-less, space/apostrophe-less key used to compare readings across sources."""
    return re.sub(r"[^a-zü]", "", strip_tones(p).replace("v", "ü"))


def pinyin_toned_key(p: str) -> str:
    """Toned comparison key ignoring spacing/apostrophes/case."""
    return re.sub(r"[\s'’·\-]", "", nfc(p).lower())


def syllable_starts_with_vowel(syl: str) -> bool:
    return bool(syl) and strip_tones(syl[0]) in "aeo"


def display_pinyin(raw: str) -> str:
    """'ǒu ěr' -> "ǒu'ěr"; 'ài hù' -> 'àihù'; keeps already-joined strings, normalises ’."""
    s = nfc(raw).replace("’", "'").replace("‘", "'").strip()
    s = re.sub(r"[（(].*?[）)]", lambda m: m.group(0), s)
    parts = [p for p in re.split(r"\s+", s) if p]
    out = ""
    for p in parts:
        if out and syllable_starts_with_vowel(p) and not out.endswith("'"):
            out += "'"
        out += p
    return out


# --- pinyin syllable validation ------------------------------------------- #
_INITIALS = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x",
             "r", "z", "c", "s", "y", "w", ""]
_FINALS = ["iang", "iong", "uang", "ueng", "ang", "eng", "ing", "ong", "ian", "iao", "uai", "uan",
           "üan", "ai", "ei", "ao", "ou", "an", "en", "er", "in", "un", "ün", "ia", "ie", "iu", "ua",
           "uo", "ui", "üe", "ue", "a", "o", "e", "i", "u", "ü", "n", "ng", "m"]
VALID_SYLLABLES = {i + f for i in _INITIALS for f in _FINALS
                   # zero-initial syllables never start with i/u/ü (written y-/w-), except interjections
                   if not (i == "" and f[0] in "iuü")}
# add erhua and interjections
VALID_SYLLABLES |= {"r", "hm", "hng", "ng", "n", "m"}


def segment_pinyin(raw: str) -> list[str] | None:
    """Segment into syllables (chunks split on spaces/apostrophes/brackets); None if impossible."""
    out: list[str] = []
    for chunk in re.split(r"[\s'’·（）()]+", nfc(raw)):
        if not chunk:
            continue
        seg = _segment_chunk(chunk)
        if seg is None:
            return None
        out += seg
    return out or None


def _segment_chunk(raw: str) -> list[str] | None:
    s = pinyin_key(raw)
    if not s:
        return None
    memo: dict[int, list[str] | None] = {}

    def go(i: int):
        if i == len(s):
            return []
        if i in memo:
            return memo[i]
        for L in range(min(6, len(s) - i), 0, -1):
            syl = s[i:i + L]
            if syl in VALID_SYLLABLES and not (syl in {"r", "n", "m", "ng"} and i == 0 and len(s) > L):
                rest = go(i + L)
                if rest is not None:
                    memo[i] = [syl] + rest
                    return memo[i]
        memo[i] = None
        return None

    return go(0)


def pinyin_is_plausible(raw: str, hanzi: str) -> bool:
    seg = segment_pinyin(raw)
    if seg is None:
        return False
    n = len([c for c in hanzi if "㐀" <= c <= "鿿"])
    erhua = hanzi.endswith("儿") and seg and seg[-1] == "r"
    # every hanzi needs one syllable (儿 may merge as 'r'); allow segmentation ambiguity ±1
    target = n - (1 if hanzi.endswith("儿") and not erhua else 0)
    return abs(len(seg) - n) <= 1 or len(seg) == target


def split_th(s: str) -> list[str]:
    """Split a Thai gloss string into separate meanings on ';'."""
    return [p.strip() for p in re.split(r"[;；]", s) if p.strip()]


def split_en(s: str) -> list[str]:
    return [p.strip() for p in re.split(r"[;；]", s) if p.strip()]
