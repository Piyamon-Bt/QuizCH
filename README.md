# HSK 5 Vocabulary Trainer

A personal Chinese vocabulary trainer for HSK 5 and beyond, built for a Thai-speaking learner.
It quizzes with four-option multiple choice (pinyin + Thai meaning), schedules reviews with
spaced repetition, and learns which words you confuse so that those words come up as
distractors more often.

- **2,163 unique headwords**: 1,300 from `HSK 5 生词.pdf` (primary source) and 1,067 from `vocabulary_band5.pdf`, with 204 in both.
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
