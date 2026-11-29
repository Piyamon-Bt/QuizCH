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
