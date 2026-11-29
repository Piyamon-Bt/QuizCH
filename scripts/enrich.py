"""Apply generated content (data/translations/enrichment.json) and example pinyin to merged entries."""
from __future__ import annotations

import re

from pypinyin import Style, pinyin as py_pinyin

from vocab_common import nfc, pinyin_toned_key, segment_pinyin, strip_tones

CJK = re.compile(r"[㐀-鿿]")


def split_toned(p: str) -> list[str] | None:
    """'ǒu'ěr' -> ['ǒu', 'ěr'] (toned syllables), using the toneless segmentation."""
    chunks = [c for c in re.split(r"[\s'’·（）()]+", nfc(p)) if c]
    out: list[str] = []
    for c in chunks:
        seg = segment_pinyin(c)
        if seg is None:
            return None
        # strip_tones maps char→char 1:1 for letters, so slice the toned chunk by lengths
        letters = "".join(ch for ch in c if strip_tones(ch).isalpha() or ch == "ü")
        i = 0
        for s in seg:
            out.append(letters[i:i + len(s)])
            i += len(s)
    return out


_DICT: set[str] | None = None
_MAXLEN = 6
# single-character function words whose pypinyin default is usually wrong in running text
NEUTRAL_SINGLES = {"的": "de", "地": "de", "得": "de", "了": "le", "着": "zhe", "么": "me", "吗": "ma", "呢": "ne", "吧": "ba", "啊": "a"}


def _dictionary(extra: set[str]) -> set[str]:
    _VOCAB_REGISTER.update(extra)
    return extra


def segment(sentence: str, words: set[str]) -> list[str]:
    """Word segmentation with jieba (offline), dataset headwords registered as words."""
    import jieba
    global _JIEBA_READY
    if not _JIEBA_READY:
        jieba.setLogLevel(60)
        for w in words:
            if len(w) <= _MAXLEN and len(w) > 1 and w in _VOCAB_REGISTER:
                jieba.add_word(w, freq=20000)
        _JIEBA_READY = True
    out: list[str] = []
    for tok in jieba.cut(sentence, HMM=True):
        if all(CJK.match(c) for c in tok):
            out.append(tok)
        else:
            out.extend(list(tok))  # punctuation / latin one char at a time
    return out


_JIEBA_READY = False
_VOCAB_REGISTER: set[str] = set()


def join_syllables(syls: list[str]) -> str:
    out = ""
    for s in syls:
        if out and s and strip_tones(s[0]) in "aeo":
            out += "'"
        out += s
    return out


def head_syllables(headword: str, head_pinyin: str) -> list[str] | None:
    syl = split_toned(head_pinyin)
    if not syl:
        return None
    if headword.endswith("儿") and len(syl) == len(headword) and syl[-1] == "r":
        return syl[:-2] + [syl[-2] + "r", ""]  # erhua written as separate 'r'
    if headword.endswith("儿") and len(syl) == len(headword) - 1 and syl[-1].endswith("r"):
        return syl + [""]  # erhua already merged into previous syllable
    if len(syl) == len(headword):
        return syl
    return None


def sentence_pinyin(sentence: str, headword: str, head_pinyin: str, vocab_words: set[str] = frozenset()) -> str:
    """Tone-marked, word-segmented pinyin; the headword's verified reading overrides pypinyin."""
    words = _dictionary(set(vocab_words) | {headword})
    head = head_syllables(headword, head_pinyin)
    parts: list[str] = []
    # split around headword occurrences first so it is never merged with neighbours
    pieces: list[str] = []
    for i, chunk in enumerate(sentence.split(headword)):
        if i:
            pieces.append(headword)
        if chunk:
            pieces.extend(segment(chunk, words))
    for seg in pieces:
        if not CJK.match(seg[0]):
            parts.append(PUNCT.get(seg, seg))
            continue
        if seg == headword and head:
            syl = head
        elif len(seg) == 1 and seg in NEUTRAL_SINGLES:
            syl = [NEUTRAL_SINGLES[seg]]
        else:
            syl = [x[0] for x in py_pinyin(seg, style=Style.TONE, heteronym=False)]
            if headword in seg and head:  # headword inside a longer dictionary word
                k = seg.index(headword)
                syl[k:k + len(headword)] = head
        parts.append(" " + join_syllables(syl))
    out = "".join(parts)
    out = re.sub(r"\s+", " ", out)
    out = re.sub(r"\s+([,.!?;:)\]»\"])", r"\1", out).strip()
    out = re.sub(r"(^|[.!?] )([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])", lambda m: m.group(1) + m.group(2).upper(), out)
    return out


PUNCT = {"，": ", ", "。": ". ", "！": "! ", "？": "? ", "；": "; ", "：": ": ", "、": ", ", "“": " \"", "”": "\" ",
         "（": " (", "）": ") ", "《": " «", "》": "» ", "…": "… ", "—": "—"}


def apply_enrichment(vocab: dict[str, dict], enrichment: dict[str, dict], log: dict) -> None:
    vocab_words = {h for h in vocab if len(h) > 1}
    for hanzi, v in vocab.items():
        e = enrichment.get(hanzi)
        if not e:
            log["decisions"].append({"type": "no_enrichment", "hanzi": hanzi})
            continue
        if e.get("pinyin_fix"):
            log["decisions"].append({"type": "pinyin_fix", "hanzi": hanzi, "from": v["pinyin"], **e["pinyin_fix"]})
            v["pinyin"] = e["pinyin_fix"]["pinyin"]
        v["quiz_th"] = e["quiz_th"]
        v["category"] = e["category"]
        for p in e["part_of_speech"]:
            if p not in v["part_of_speech"]:
                v["part_of_speech"].append(p)
        if not v["meaning_th"] and e.get("meaning_th"):
            v["meaning_th"] = e["meaning_th"]
            v["thai_generated"] = True
        if v["primary_source"] == "HSK5":
            by_zh = {x["chinese"]: x["thai"] for x in e["examples"]}
            for ex in v["examples"]:
                if ex["chinese"] in by_zh:
                    ex["thai"] = by_zh[ex["chinese"]]
                    ex["thai_generated"] = True
        else:
            v["examples"] = [{"chinese": x["chinese"], "thai": x["thai"], "thai_generated": True, "example_generated": True}
                             for x in e["examples"]]
        for r_out in e.get("readings", []):
            for r in v["readings"]:
                if pinyin_toned_key(r["pinyin"]) == pinyin_toned_key(r_out["pinyin"]):
                    r["meaning_th"] = r_out.get("meaning_th") or r["meaning_th"]
                    r["quiz_th"] = r_out.get("quiz_th")
                    r["thai_generated"] = True
        for r in v["readings"]:
            if not r.get("quiz_th"):
                r["quiz_th"] = v["quiz_th"] if pinyin_toned_key(r["pinyin"]) == pinyin_toned_key(v["pinyin"]) else (r["meaning_th"][:1] or [""])[0]
        if v["readings"]:  # primary reading mirrors top-level fields
            v["readings"][0]["meaning_th"] = v["readings"][0]["meaning_th"] or v["meaning_th"]
        for ex in v["examples"]:
            ex["pinyin"] = sentence_pinyin(ex["chinese"], hanzi, v["pinyin"], vocab_words)
            ex["pinyin_generated"] = True
