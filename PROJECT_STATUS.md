# Project Status — HSK 5 Vocabulary Trainer

_Last updated: 2026-11-29_

## Summary

All five phases are implemented. The app builds, the tests pass, and it runs locally on desktop
and mobile. It has not been deployed to Vercel yet, because that needs your GitHub repository and
Vercel account (see README → Deploy).

## Phase 1 — Data preparation ✅

| Metric | Value |
|---|---|
| HSK 5 entries extracted (`HSK 5 生词.pdf`, 114 pages) | 1,300 (numbered 1–1300, no gaps) |
| Band 5 entries extracted (`vocabulary_band5.pdf`, 24 pages) | 1,071 (numbered 1–1071, no gaps) |
| Unique headwords, HSK 5 / Band 5 | 1,300 / 1,067 |
| Repeated headwords within Band 5 | 4 entries (编辑 ×2, 扇 ×2, 吐 ×2, 品 ×2) |
| Headwords in both files | 204 |
| Added from Band 5 only | 863 |
| **Final unique vocabulary** | **2,163** (= 1,300 + 1,067 − 204) |
| Words with multiple pronunciations | 2 (扇 shān/shàn, 吐 tǔ/tù) |
| Example sentences (all with Thai and pinyin) | 4,687 |
| Predefined confusion groups | 508 (371 semantic, 74 phonetic, 42 visual, 21 collocation), covering 915 of the 2,163 words |
| Extra wrong-answer words (not counted in the total) | 220 lower-level partner words (e.g. 竟然, 必须, 合适, 理解, 继续) |

Full details are in `reports/vocabulary-audit.json`.

### Generated content (marked in the data)

- **Thai meanings for the 863 Band-5-only words:** `thai_generated: true`.
- **Thai translations of the 2,961 HSK 5 example sentences:** `thai_generated: true` on each example.
- **Two new example sentences for each Band-5-only word:** `example_generated: true`.
- **A short Thai quiz meaning, part of speech and semantic category for every word.**
- **Pinyin for every example sentence**, generated offline with jieba + pypinyin. The headword's verified pinyin always overrides it. Marked `pinyin_generated: true`.

### Manual corrections (`data/overrides.json`)

- **差点儿:** pinyin set to the standard chàdiǎnr. Band 5 has chā(yì)diǎnr.
- **吐:** separate Thai meanings for tǔ (spit out) and tù (vomit).
- **纪录:** added two example sentences. The HSK source had only "variant of 记录" and a "-" placeholder.

### Known data-quality notes

- **Odd HSK 5 examples:** a few of the source example sentences are classical, garbled or idiomatic, for example under 弱, 劝, 顿, 非 and 方. They were kept as-is because the primary source is never rewritten, and translated as faithfully as possible.
- **Multi-sense words:** for words like 便, 支, 则, 装, 所 and 套, the short quiz meaning covers the main sense or two. The library shows every meaning.
- **Machine-assisted text:** the generated Thai and the example pinyin are machine-assisted. Have a teacher spot-check them, starting with the words listed above.

## Phase 2 — Learning engine ✅

- **Distractor selection** (`distractorService`): uses the 7-tier priority with weighted sampling, plus checks so that no other card is also a correct answer.
- **Questions** (`quizService`): Fisher–Yates shuffle; avoids repeating the same option set or answer position. A word with two pronunciations shows only one of them per question.
- **Spaced repetition and practice modes** (`reviewService`): review intervals of 1/3/7/14/30 days. A wrong answer comes back after 3–5 other questions. The app uses a single mode, "ฝึกครบทุกคำ": it covers all words until each has been answered correctly once, then continues weighted toward due, wrong and confused words.
- **Progress** (`progressService`): mastery (≥5 correct, ≥3 in a row, ≥3 different days, no recent unresolved mistake), combo and milestones, daily streak, Wrong Answer Bank, confusion tracking, dashboard statistics.
- **Storage** (`storageService`): versioned LocalStorage, recovery from corrupted data with a backup copy, export/import, merging data from two devices.

## Phase 3 — User interface ✅

Minimal monochrome design (light-gray canvas, flat white cards, pill navigation, card carousel), responsive from phone to desktop. Pages: Dashboard, Quiz (ฝึกครบทุกคำ), Vocabulary Library, Wrong Answer Bank, VS Bank (confusing words), and Data/Settings. Answer cards show every Thai meaning from the file, with pinyin smaller underneath. Also: light/dark/system theme, keyboard shortcuts (1–4, Enter),
Web Speech API (zh-CN) audio after each answer, and a mobile bottom navigation bar.

## Phase 4 — Data management ✅

- **Personal vocabulary import:** validates the file, previews the changes, merges without duplicates, and leaves progress untouched.
- **Backups:** export of personal vocabulary; export, import (merge or replace) and reset of learning progress.

## Phase 5 — Validation ✅ (deployment pending your accounts)

- `npm test`: 48 Vitest tests, all passing, including a check of every one of the 2,163 words.
- `npm run test:data`: 13 Python pipeline tests, all passing.
- `npm run build`: passes.
- Checked by hand in the browser: desktop, a 375 px mobile viewport, and dark mode.

## Next steps (optional)

- **Deploy:** push to GitHub and import the repository into Vercel.
- **Review content:** have a Chinese teacher spot-check the generated Thai, especially the Band-5-only words and the short quiz meanings for words with many senses.
- **Grow your VS list:** add personal groups as you study. The app also learns from every wrong answer.

---

## Update 2026-12-01 — HSK 4 (3.0), part of speech, HSK 5 audit

### Reference CSV validation
| File | Rows | Expected | Unique headwords | Status |
|---|---:|---:|---:|---|
| hsk30-band1.csv | 500 | 500 | 497 | ✅ |
| hsk30-band2.csv | 772 | 772 | 764 | ✅ |
| hsk30-band3.csv | 973 | 973 | 966 | ✅ |
| hsk30-band4.csv | 1,000 | 1,000 | 995 | ✅ |
| hsk30-band5.csv | 1,071 | 1,071 | 1,067 | ✅ |

### HSK 4 (3.0) — implemented
- 3,245 rows (Bands 1–4) → 3,166 unique headwords; 72 headwords have several rows (readings/senses), all kept with their band.
- Every row has Thai, English, part of speech and traditional form; every headword has ≥2 examples with pinyin and Thai.
- Manual review: 41 items (29 traditional-form disagreements with OpenCC, 12 senses flagged uncertain) — `reports/hsk4-dataset-report.json`.
- Separate dataset file (`public/data/hsk4/vocabulary.json`), separate IDs (`hsk4-…`), separate progress.

### App
- Dataset selector (sidebar, overview, library). Storage schema v2 with per-dataset progress; v1 data migrated into HSK 5 with a backup copy.
- Part-of-speech taxonomy (15 classes), labels in the library and after answering, multi-select POS practice on the quiz page,
  library filters for dataset, band, POS, status, previously incorrect and bookmarked.
- Distractors: priority tiers are now sampled in order (personal / wrong history / confusion groups → similarity → same POS/category).

### HSK 5 — audit only, awaiting approval
- `HSK5_VOCABULARY_AUDIT.md`: matches **neither** list exactly — all 1,067 Band 5 headwords present + 1,096 HSK 2.0 words;
  vs cumulative Bands 1–5: 1,845 matched, 2,378 missing (Bands 1–4), 318 additional.
- 50 pronunciation differences (10 genuine extra readings, 5 tone differences, 20 neutral-tone, 15 sandhi notation), 9 headwords with a reference reading not in HSK 5.
- POS proposal for all 2,163 entries (145 need review) in `reports/hsk5-pos-proposal.csv` — **not applied**.
- HSK 5 files are byte-identical to the baseline (`data/reference/hsk5-baseline.sha256`, enforced by tests).

### Tests
- `npm test`: 59 passing (incl. every HSK 4 and HSK 5 word builds a single-answer question with no repeated meanings, v1→v2 migration, dataset independence, HSK 5 checksum).
- `npm run build`: passing.

## Update 2026-12-01 — HSK 5 (3.0) added

The existing HSK 5 dataset is unchanged; the checksums still match the baseline. A new, separate dataset, **HSK 5 (3.0)**, was added. It covers cumulative Bands 1–5 from the HSK 3.0 CSVs.

- **Size:** 4,316 rows, giving 4,223 unique headwords. Per band: 497 / 764 / 966 / 995 / 1,067.
- **Content:** Bands 1–4 reuse the HSK 4 (3.0) enrichment. Band 5 is new (`data/translations/hsk30-band5-enrichment.json`, 1,067 headwords / 1,071 senses). Every row has Thai, English, part of speech and the traditional form. No row is missing Thai.
- **Manual review:** 52 items, listed in `reports/hsk5v3-dataset-report.json`. These include uncertain POS for 加上, 加以, 尽可能, 决不, 可 and 年前. Two more are worth checking: 牛 as "awesome" (Band 5), and the Band 5 senses of 刻 ("to carve") and 落 (là).
- **Data files:** IDs are `hsk5v3-…`, the file is `public/data/hsk5v3/vocabulary.json`, and progress is kept separately.
- **App:** the dataset selector now shows three choices, and the quiz has Band 1–5 filters.
- **Tests:** `npm test` has 63 tests, all passing. Every HSK 5 (3.0) word builds a single-answer question. `npm run build` passes.

## Update 2026-12-01 — HSK 3 (3.0) added

- New separate dataset **HSK 3 (3.0)** = Bands 1–3: 2,245 rows → 2,193 headwords (497 / 764 / 966 per band), IDs `hsk3-…`, file `public/data/hsk3/vocabulary.json`, own progress.
- Content reuses the HSK 4 (3.0) enrichment (no new translations); 15 manual-review items in `reports/hsk3-dataset-report.json` (subset of the HSK 4 list).
- Dataset selector now has four choices; quiz shows Band 1–3 filters.
- `npm test`: 66 passing; `npm run build` passing; HSK 5 checksums unchanged.
