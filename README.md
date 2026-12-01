# HSK 5 Vocabulary Trainer

A personal Chinese vocabulary trainer for HSK 5 and beyond, built for a Thai-speaking learner.
It quizzes with four-option multiple choice (pinyin + Thai meaning), schedules reviews with
spaced repetition, and learns which words you confuse so that those words come up as
distractors more often.

- **Four independent datasets** (switch in the sidebar; each keeps its own progress, combo, review schedule and Wrong Answer Bank):
  - **HSK 3 (3.0)** — HSK 3.0 Bands 1–3: 2,245 official rows = 2,193 headwords (same enrichment as HSK 4).
  - **HSK 4 (3.0)** — HSK 3.0 Bands 1–4 (GF0025-2021): 3,245 official rows = 3,166 headwords, with band, pinyin, Thai/English meaning, part of speech, traditional form and examples.
  - **HSK 5 (3.0)** — HSK 3.0 Bands 1–5 (cumulative): 4,316 official rows = 4,223 headwords. Bands 1–4 reuse the HSK 4 enrichment; Band 5 rows have their own enrichment (`data/translations/hsk30-band5-enrichment.json`).
  - **HSK 5 (Existing Dataset)** — 2,163 headwords: 1,300 from `HSK 5 生词.pdf` (primary) + 1,067 from `vocabulary_band5.pdf` (204 shared). **Read-only** pending the audit in `HSK5_VOCABULARY_AUDIT.md`.
- Static frontend: React + TypeScript + Vite + Tailwind CSS. No backend, no database, no paid API.
- Progress is saved in the browser's LocalStorage. Back it up with Export/Import (see below).

---

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # Vitest: learning engine + dataset checks
npm run test:data    # Python: extraction / merge pipeline
npm run build        # production build → dist/
```

Node 20+ is required. The data scripts need Python 3.10+:

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The framework is detected as **Vite**.
3. Keep the defaults: build command `npm run build`, output directory `dist`. `vercel.json` already contains the SPA rewrites and cache headers for `/data/*`.
4. Deploy. Every push to the default branch redeploys automatically.

The app only needs the static files in `dist/`. It makes no server calls at runtime.

---

## Project layout

```
src/
  services/      pure, framework-free logic (unit-tested)
    vocabularyService.ts   loads data, builds indexes, personal import/export
    distractorService.ts   picks confusable wrong options and validates them
    quizService.ts         builds questions (Fisher–Yates shuffle) and grades answers
    reviewService.ts       spaced-repetition schedule, session queue, practice modes
    progressService.ts     answer bookkeeping, mastery, combo, streak, dashboard stats
    storageService.ts      versioned LocalStorage, corruption recovery, backup/restore
  hooks/  components/  pages/  types/  utils/
  config.ts      tunable thresholds (mastery, intervals, combo milestones)
public/data/
  vocabulary.json          master dataset (generated, do not edit by hand)
  confusion-groups.json    predefined confusing-word groups
  auxiliary-words.json     non-HSK-5 words used only as distractors / comparison partners
  personal-vocabulary.json your personal VS groups and words (edit freely)
  metadata.json            dataset counts
scripts/                   Python data pipeline + tests
data/overrides.json        manual corrections applied on top of the extracted data
data/translations/enrichment.json  generated Thai glosses and example translations
reports/vocabulary-audit.json      extraction and merge audit
templates/personal-vocabulary.template.json
```

---

## Adding vocabulary

There are three ways to add words, depending on where they come from.

1. **Personal words (most common).** Add entries to `public/data/personal-vocabulary.json`, or import a file in the app (see below). Each entry needs at least `hanzi`, `pinyin`, and `meaning_th` or `quiz_th`. See `templates/personal-vocabulary.template.json`. Personal words are added to the library and to quizzes, and the dashboard shows them separately from the official count.
2. **Correcting a master entry.** Add a patch to `data/overrides.json`, then run `npm run data:merge && npm run data:validate`. The `id` field is never changed, so existing progress is kept.
3. **New source PDFs.** See [Regenerating the dataset](#regenerating-the-dataset).

## Adding VS (confusing) vocabulary

- **In the app:** in the **Library**, tick two or more words and choose **สร้างกลุ่ม VS ส่วนตัว**. After a wrong answer, you can also tap **เพิ่มเป็นคู่ VS ส่วนตัว**.
- **In the repository:** add a group to `confusionGroups` in `public/data/personal-vocabulary.json`:

```json
{
  "id": "personal-002",
  "words": ["居然", "竟然"],
  "reason": "Asked ChatGPT to compare",
  "priority": 10,
  "source": "ChatGPT",
  "explanation_th": { "居然": "…", "竟然": "…" }
}
```

Personal groups always rank above the predefined groups when distractors are chosen. You do not
have to add anything for words you actually mix up: every wrong answer is recorded, and the
word you picked becomes a likely distractor for that word in later questions.

## Importing vocabulary from ChatGPT

The app never reads your ChatGPT history. Only files you provide are imported.

1. Ask ChatGPT for the format, for example: *"Compare 居然 and 竟然 for a Thai learner. Output JSON exactly in this schema: …"* and paste the template from `templates/personal-vocabulary.template.json`.
2. Save the answer as a `.json` file.
3. In the app, go to **ข้อมูล → นำเข้าคำศัพท์** and select the file. The app validates it and previews the new words and groups. It then merges them into what you already have: duplicates are skipped and learning progress is untouched. The result is stored in LocalStorage.
4. Optional: **ส่งออกคำศัพท์ส่วนตัว** downloads everything you have imported. Commit that file as `public/data/personal-vocabulary.json` so every device gets it after the next Vercel deploy (Method A).

## Backing up and restoring progress

LocalStorage belongs to one browser on one device and does **not** sync anywhere.

- **Back up:** go to **ข้อมูล → ส่งออกความคืบหน้า** and keep the downloaded `hsk5-progress-YYYY-MM-DD.json` file somewhere safe (iCloud Drive, Google Drive and so on).
- **Restore on another device:** open the deployed site on that device, go to **ข้อมูล → นำเข้าความคืบหน้า**, and choose the file. Then pick one of:
  - **รวมกับข้อมูลปัจจุบัน** (merge): for each word, the more recently reviewed record wins, and counters take the larger value.
  - **แทนที่ทั้งหมด** (replace): overwrites what is in this browser.
- **Reset:** **ข้อมูล → รีเซ็ต** asks for confirmation. It keeps your personal words and groups.

If stored data is ever corrupted, the app starts with fresh progress and keeps the corrupted
data under a `hsk5-trainer:state:corrupted:<timestamp>` key, so it can be recovered by hand.

---

## HSK 4 (3.0) dataset

Reference CSVs live in `data/reference/hsk30/` (`hsk30-band1.csv` … `hsk30-band5.csv`).

```bash
npm run data:hsk4:validate   # row counts 500/772/973/1000/1071, ids, bands, empty cells
npm run data:hsk3            # → public/data/hsk3/vocabulary.json + reports/hsk3-dataset-report.json
npm run data:hsk4            # → public/data/hsk4/vocabulary.json + reports/hsk4-dataset-report.json
npm run data:hsk5v3          # → public/data/hsk5v3/vocabulary.json + reports/hsk5v3-dataset-report.json
```

- One entry per normalised headword (`hsk4-<hanzi>`); every CSV row is kept as a sense in `readings`
  with its own `band`, `source_id`, pinyin, Thai/English meaning and part of speech (e.g. 好 hǎo B1 / hǎo B2 / hào B4).
- Annotated official entries are preserved: alternatives (`爸爸|爸` → variants), usage notes (`家（科学家）`), optional
  syllables (`有（一）些`), homograph numbers (`称1`) and patterns (`…极了`).
- Thai/English/POS/examples come from `data/translations/hsk4-enrichment.json` (generated, marked `thai_generated`);
  uncertain senses and traditional-form disagreements with OpenCC are listed in `reports/hsk4-dataset-report.json`.
- To regenerate the enrichment batches: `.venv/bin/python scripts/build_hsk4.py batches`, fill `data/batches/hsk4/out/`, check with
  `scripts/check_hsk4_batch.py Hxx`, then fold them into `hsk4-enrichment.json`.

## Part of speech

15 classes (`src/utils/pos.ts`): 名词 noun · 动词 verb · 形容词 adjective · 副词 adverb · 代词 pronoun · 介词 preposition ·
连词 conjunction · 量词 measure word · 数词 numeral · 助词 particle · 叹词 interjection · 拟声词 onomatopoeia · 成语 idiom ·
固定短语 fixed expression · 其他 other. Words can have several; HSK 3.0 entries store POS per sense. Older HSK 5 labels
(`phrase`, `auxiliary verb`) are mapped for display only. The quiz page can practise selected classes; labels are shown
after answering so they don't give the answer away.

## HSK 5 audit (approval required)

```bash
npm run audit:hsk5   # read-only; writes HSK5_VOCABULARY_AUDIT.md, reports/hsk5-audit.json, reports/hsk5-pos-proposal.csv
```

The HSK 5 files are protected by `data/reference/hsk5-baseline.sha256` (checked by the test suite). Do **not** run
`npm run data:merge` / `data:validate` until HSK 5 changes are approved — they regenerate those files.

## Progress storage (schema v2)

LocalStorage holds one slot per dataset (`datasets.hsk5`, `datasets.hsk4`) plus shared preferences, streak and personal
vocabulary. Data saved by the earlier single-dataset version is migrated automatically into the HSK 5 slot (IDs unchanged)
and the original is kept under `hsk5-trainer:state:v1-backup`. Old backup files can still be imported (into HSK 5).

## Regenerating the dataset

```bash
# 1. put the PDFs in source-pdfs/ (git-ignored – they are third-party material)
#    source-pdfs/HSK 5 生词.pdf   source-pdfs/vocabulary_band5.pdf
npm run data:extract       # → data/intermediate/{hsk5,band5}_raw.json
npm run data:merge         # → public/data/vocabulary.json   (applies enrichment + overrides)
npm run data:validate      # → reports/vocabulary-audit.json + public/data/metadata.json
npm run test:data && npm test
```

How the pipeline works:

- **Extraction** (`extract_vocabulary.py`) reads the PDFs by table-column position with PyMuPDF. The Thai font in the HSK file maps "า" to `#` or `,`. This is repaired only in spans set in a Thai font, so genuine commas are kept.
- **Normalization** (`vocab_common.py`) converts to NFC, removes whitespace, and separates traditional characters, part-of-speech annotations like `（动）`, homograph numbers like `²`, optional infixes like `差（一）点儿`, and usage notes like `品（工艺品）`.
- **Merge** (`merge_vocabulary.py`):
  - HSK 5 is the source of truth. On overlap, Band 5 only adds its source membership and any genuinely different pronunciation.
  - Tone-sandhi spellings (`yídàn`) and neutral-tone variants (`biānji`) are not counted as new readings.
  - Band 5 pinyin that is invalid (the typo `uándàn`) is ignored.
  - IDs are `vocab-<hanzi>`, so they stay the same however the list is reordered or extended.
- **Enrichment** (`enrich.py`):
  - Applies `data/translations/enrichment.json`: short quiz meanings, part of speech, semantic category, Thai example translations, and new examples for Band-5-only words. All of these are marked `thai_generated` / `example_generated`.
  - Generates example pinyin offline (jieba + pypinyin). The headword's own verified pinyin always takes precedence.
- **Validation** (`validate_vocabulary.py`) recomputes every count, checks that each numbered source entry maps to exactly one headword, and fails if an entry is lost or an ID is duplicated.

To produce new Thai content for new words, add them to `data/batches/in/`, write the outputs to
`data/batches/out/`, check them with `scripts/check_batch.py`, and fold them into
`enrichment.json` with `npm run data:translations`.

## Learning rules (configurable in `src/config.ts`)

| Rule | Default |
|---|---|
| Review intervals after successive successful reviews | 1 → 3 → 7 → 14 → 30 days |
| Wrong answer | asked again after 3–5 other questions, mastery level −2, due now |
| Mastered | ≥5 correct, ≥3 in a row, correct on ≥3 different days, no recent unresolved mistake |
| Combo milestones | 5, 10, 20, 50, 100 |
| Practice (single mode: ฝึกครบทุกคำ) | asks every word until each is answered correctly at least once (wrong ones return after 3–5 questions); afterwards keeps going, weighted toward due → wrong → confused → learning words. Confusing-group explanations are shown after every answer |
| Answer cards | show **every** Thai meaning from the source file, with pinyin smaller underneath; no two cards may share a meaning, repeat the same text, or show another reading of the same word |

Distractors are chosen by weighted sampling over these tiers, in priority order:

1. Personal VS groups
2. Your wrong-answer history
3. Predefined confusion groups
4. Similar Thai or English meaning
5. Shared characters
6. Similar pinyin
7. Same part of speech and category
8. Random words

Before an option is shown, it is rejected if its meaning duplicates the answer, if it repeats
another card, or if it is another reading of the same word. The option set and the correct
position are re-drawn if they repeat the previous appearance. For words with more than one
pronunciation, only one reading ever appears among the options, so each question has exactly
one correct card.

Dashboard numbers are vocabulary-quiz statistics only. They are not converted into an
estimated HSK exam score.
# QuizCH
