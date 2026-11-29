#!/usr/bin/env python3
"""Unit + integration tests for the vocabulary pipeline.  Run: npm run test:data"""
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from extract_vocabulary import parse_senses, repair_thai, split_hanzi_pinyin  # noqa: E402
from merge_vocabulary import is_neutral_tone_variant, is_sandhi_only, make_id  # noqa: E402
from vocab_common import display_pinyin, normalize_headword, segment_pinyin  # noqa: E402
from enrich import head_syllables, sentence_pinyin  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent


class ThaiRepair(unittest.TestCase):
    def test_sara_aa_glyphs(self):
        self.assertEqual(repair_thai("คว#มหม#ย"), "ความหมาย")
        self.assertEqual(repair_thai("ก,รกระทำ,"), "การกระทำ")
        self.assertEqual(repair_thai("ริมแม่นำ้#"), "ริมแม่น้ำ")
        self.assertEqual(repair_thai("ใกล้คำ่#"), "ใกล้ค่ำ")


class Extraction(unittest.TestCase):
    def test_senses_split_english_thai(self):
        s = parse_senses(["1. to cherish", "2. to love and protect รักและปกป้อง", "3. tangent (math) [คณิต] เส้นตรง"])
        self.assertEqual([x["en"] for x in s], ["to cherish", "to love and protect", "tangent (math)"])
        self.assertEqual(s[1]["th"], "รักและปกป้อง")
        self.assertEqual(s[2]["th"], "[คณิต] เส้นตรง")

    def test_thai_line_wrap_joins_without_space(self):
        s = parse_senses(["1. queer character (ใช้เยาะเย้ยบุคคลที่ไม่มีความ", "สามารถ)"])
        self.assertIn("ความสามารถ", s[0]["th"])

    def test_merged_band_cell(self):
        self.assertEqual(split_hanzi_pinyin("差（一）点儿chā（yì）diǎnr"), ("差（一）点儿", "chā（yì）diǎnr"))


class Normalisation(unittest.TestCase):
    def test_headword_annotations(self):
        self.assertEqual(normalize_headword("称²（动）")["hanzi"], "称")
        self.assertEqual(normalize_headword("称²（动）")["homograph"], 2)
        self.assertEqual(normalize_headword("打（介）")["pos"], ["preposition"])
        h = normalize_headword("差（一）点儿")
        self.assertEqual((h["hanzi"], h["variants"]), ("差点儿", ["差一点儿"]))
        self.assertEqual(normalize_headword("品（工艺品）")["note"], "工艺品")

    def test_pinyin(self):
        self.assertEqual(display_pinyin("ǒu ěr"), "ǒu'ěr")
        self.assertEqual(display_pinyin("ài hù"), "àihù")
        self.assertIsNone(segment_pinyin("uándàn"))  # Band-5 typo detected
        self.assertEqual(segment_pinyin("zǔ’ài"), ["zu", "ai"])

    def test_reading_variants(self):
        self.assertTrue(is_sandhi_only("一旦", "yídàn", "yīdàn"))
        self.assertTrue(is_sandhi_only("不得了", "búdéliǎo", "bùdéliǎo"))
        self.assertFalse(is_sandhi_only("吐", "tù", "tǔ"))  # genuine second reading
        self.assertTrue(is_neutral_tone_variant("biānji", "biānjí"))

    def test_stable_ids(self):
        self.assertEqual(make_id("偶尔"), "vocab-偶尔")

    def test_example_pinyin(self):
        self.assertEqual(head_syllables("差点儿", "chàdiǎnr"), ["chà", "diǎnr", ""])
        p = sentence_pinyin("他生气地扇了对方一巴掌。", "扇", "shān", {"生气"})
        self.assertIn(" de shān ", p)


class GeneratedData(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.audit = json.loads((ROOT / "reports" / "vocabulary-audit.json").read_text())
        cls.vocab = json.loads((ROOT / "public" / "data" / "vocabulary.json").read_text())["vocabulary"]

    def test_counts(self):
        a = self.audit
        self.assertEqual(a["hsk5"]["extracted_entries"], 1300)
        self.assertEqual(a["band5"]["extracted_entries"], 1071)
        self.assertEqual(a["hsk5"]["missing_numbers"], [])
        self.assertEqual(a["band5"]["missing_numbers"], [])
        total = a["hsk5"]["unique_headwords"] + a["band5"]["unique_headwords"] - a["merge"]["overlapping_headwords"]
        self.assertEqual(len(self.vocab), total)
        self.assertEqual(a["blocking_problems"], [])

    def test_no_duplicate_headwords(self):
        hz = [v["hanzi"] for v in self.vocab]
        self.assertEqual(len(hz), len(set(hz)))

    def test_primary_source_priority(self):
        d = {v["hanzi"]: v for v in self.vocab}
        v = d["损失"]
        self.assertEqual(v["primary_source"], "HSK5")
        self.assertEqual(set(v["sources"]), {"HSK5", "BAND5"})
        self.assertFalse(v["thai_generated"])  # Thai meanings come from the HSK file

    def test_polyphones(self):
        d = {v["hanzi"]: v for v in self.vocab}
        self.assertEqual([r["pinyin"] for r in d["扇"]["readings"]], ["shān", "shàn"])
        self.assertEqual([r["pinyin"] for r in d["吐"]["readings"]], ["tǔ", "tù"])


if __name__ == "__main__":
    unittest.main(verbosity=1)
