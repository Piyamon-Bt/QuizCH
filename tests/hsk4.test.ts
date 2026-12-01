import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildQuestion, countCorrectOptions } from '../src/services/quizService';
import { createInitialState } from '../src/services/storageService';
import { buildIndex } from '../src/services/vocabularyService';
import { normalizePos, normalizePosList, POS_CODES, posLabelZh } from '../src/utils/pos';
import { seededRng } from '../src/utils/random';
import { realDataset } from './fixtures';

const root = resolve(__dirname, '..');
const hsk4 = realDataset('hsk4');
const hsk5 = realDataset('hsk5');

describe('part-of-speech taxonomy', () => {
  it('supports the 15 classes with zh/th labels and legacy aliases', () => {
    expect(POS_CODES).toHaveLength(15);
    expect(normalizePos('phrase')).toBe('fixed expression');
    expect(normalizePos('auxiliary verb')).toBe('verb');
    expect(normalizePos('名词')).toBe('noun');
    expect(normalizePosList(['verb', 'noun', 'verb'])).toEqual(['verb', 'noun']);
    expect(posLabelZh(['verb', 'noun'])).toBe('动词 · 名词');
  });
});

describe('HSK 5 dataset is untouched', () => {
  it('matches the recorded baseline checksums', () => {
    const baseline = readFileSync(resolve(root, 'data/reference/hsk5-baseline.sha256'), 'utf8').trim().split('\n');
    for (const line of baseline) {
      const [hash, file] = line.split(/\s+/);
      expect(createHash('sha256').update(readFileSync(resolve(root, file))).digest('hex'), file).toBe(hash);
    }
  });
});

describe.skipIf(!hsk4)('HSK 4 (3.0) dataset', () => {
  const vocab = hsk4!.vocabulary;
  const rows: Array<{ band?: number }> = vocab.flatMap((v) => (v.readings.length ? v.readings.map((r) => ({ band: r.band })) : [{ band: v.band }]));

  it('contains all 3,245 reference rows from Bands 1–4 (3,166 headwords)', () => {
    expect(rows).toHaveLength(3245);
    expect(vocab).toHaveLength(3166);
    const perBand = [1, 2, 3, 4].map((b) => rows.filter((r) => r.band === b).length);
    expect(perBand).toEqual([500, 772, 973, 1000]);
    expect(new Set(vocab.flatMap((v) => v.source_refs!.HSK30!)).size).toBe(3245);
  });

  it('is separate from HSK 5: own ids, no merging, overlaps kept', () => {
    for (const v of vocab) expect(v.id).toBe(`hsk4-${v.hanzi}`);
    expect(new Set(vocab.map((v) => v.id)).size).toBe(vocab.length);
    const h5 = new Set(hsk5!.vocabulary.map((v) => v.hanzi));
    const overlap = vocab.filter((v) => h5.has(v.hanzi));
    expect(overlap.length).toBeGreaterThan(700); // overlapping words remain in both datasets
    expect(hsk5!.vocabulary).toHaveLength(2163);
  });

  it('preserves bands, pronunciations, POS and Thai for every row', () => {
    for (const v of vocab) {
      expect(v.bands!.length, v.hanzi).toBeGreaterThan(0);
      expect(v.band).toBe(Math.min(...v.bands!));
      expect(v.quiz_th, v.hanzi).toBeTruthy();
      expect(v.examples.length, v.hanzi).toBeGreaterThanOrEqual(2);
      for (const r of v.readings) {
        expect(r.band).toBeGreaterThanOrEqual(1);
        expect(r.part_of_speech!.length, `${v.hanzi} ${r.source_id}`).toBeGreaterThan(0);
        expect(r.quiz_th, `${v.hanzi} ${r.source_id}`).toBeTruthy();
      }
      if (!v.readings.length) expect(v.part_of_speech.length, v.hanzi).toBeGreaterThan(0);
    }
    const hao = vocab.find((v) => v.hanzi === '好')!;
    expect(hao.readings.map((r) => [r.band, r.pinyin])).toEqual([[1, 'hǎo'], [2, 'hǎo'], [4, 'hào']]);
    expect(vocab.find((v) => v.hanzi === '学习')!.part_of_speech).toEqual(expect.arrayContaining(['verb']));
  });

  it('keeps annotated official entries (variants, usage notes)', () => {
    expect(vocab.find((v) => v.hanzi === '爸爸')!.variants).toContain('爸');
    expect(vocab.find((v) => v.hanzi === '有些')!.variants).toContain('有一些');
    expect(vocab.find((v) => v.hanzi === '家')!.notes!.join()).toContain('科学家');
  });

  it('produces valid single-answer questions for every HSK 4 word', () => {
    const state = createInitialState();
    const index = buildIndex(hsk4!, state);
    expect(index.masterCount).toBe(3166);
    const rng = seededRng(44);
    for (const e of index.words) {
      const q = buildQuestion(e, { index, state, rng });
      expect(q.options, e.hanzi).toHaveLength(4);
      expect(countCorrectOptions(q, e), e.hanzi).toBe(1);
      const keys = q.options.flatMap((o) => o.meanings.map((m) => m.replace(/\s/g, '')));
      expect(new Set(keys).size, `${e.hanzi}: ${q.options.map((o) => o.meaning_th).join(' | ')}`).toBe(keys.length);
      const correct = q.options[q.correctIndex];
      const expected = q.readingIndex >= 0 ? e.readings[q.readingIndex].pinyin : e.readings.length > 1 ? e.readings[0].pinyin : e.pinyin;
      expect(correct.pinyin).toBe(expected);
    }
  }, 180_000);
});

describe('audit deliverables exist', () => {
  it('has the HSK 5 audit report and proposals (not applied)', () => {
    expect(existsSync(resolve(root, 'HSK5_VOCABULARY_AUDIT.md'))).toBe(true);
    const proposal = JSON.parse(readFileSync(resolve(root, 'data/proposals/hsk5-pos-proposal.json'), 'utf8'));
    expect(proposal.status).toMatch(/not applied/);
    expect(proposal.entries).toHaveLength(2163);
  });
});

const hsk5v3 = realDataset('hsk5v3');
describe.skipIf(!hsk5v3)('HSK 5 (3.0) dataset', () => {
  const vocab = hsk5v3!.vocabulary;
  const rows: Array<{ band?: number }> = vocab.flatMap((v) => (v.readings.length ? v.readings.map((r) => ({ band: r.band })) : [{ band: v.band }]));

  it('contains all 4,316 reference rows from Bands 1–5 (4,223 headwords)', () => {
    expect(rows).toHaveLength(4316);
    expect(vocab).toHaveLength(4223);
    expect([1, 2, 3, 4, 5].map((b) => rows.filter((r) => r.band === b).length)).toEqual([500, 772, 973, 1000, 1071]);
  });

  it('is independent from the old HSK 5 and from HSK 4', () => {
    for (const v of vocab) expect(v.id).toBe(`hsk5v3-${v.hanzi}`);
    expect(hsk5!.vocabulary.every((v) => v.id.startsWith('vocab-'))).toBe(true);
    expect(hsk4!.vocabulary.every((v) => v.id.startsWith('hsk4-'))).toBe(true);
  });

  it('has Thai, POS and band for every row; Band 5 senses differ from lower-band senses', () => {
    for (const v of vocab) {
      expect(v.quiz_th, v.hanzi).toBeTruthy();
      for (const r of v.readings) {
        expect(r.part_of_speech!.length, `${v.hanzi} ${r.source_id}`).toBeGreaterThan(0);
        expect(r.quiz_th, `${v.hanzi} ${r.source_id}`).toBeTruthy();
      }
      if (v.readings.length > 1) expect(new Set(v.readings.map((r) => `${r.pinyin}|${r.quiz_th}`)).size, v.hanzi).toBe(v.readings.length);
    }
    const da = vocab.find((v) => v.hanzi === '打')!;
    expect(da.readings.map((r) => [r.band, r.pinyin])).toEqual([[1, 'dǎ'], [4, 'dá'], [5, 'dǎ']]);
  });

  it('produces valid single-answer questions for every word', () => {
    const state = createInitialState();
    const index = buildIndex(hsk5v3!, state);
    const rng = seededRng(55);
    for (const e of index.words) {
      const q = buildQuestion(e, { index, state, rng });
      expect(countCorrectOptions(q, e), e.hanzi).toBe(1);
      const keys = q.options.flatMap((o) => o.meanings.map((m) => m.replace(/\s/g, '')));
      expect(new Set(keys).size, e.hanzi).toBe(keys.length);
    }
  }, 240_000);
});

const hsk3 = realDataset('hsk3');
describe.skipIf(!hsk3)('HSK 3 (3.0) dataset', () => {
  const vocab = hsk3!.vocabulary;
  const rows: Array<{ band?: number }> = vocab.flatMap((v) => (v.readings.length ? v.readings.map((r) => ({ band: r.band })) : [{ band: v.band }]));

  it('contains all 2,245 reference rows from Bands 1–3 (2,193 headwords)', () => {
    expect(rows).toHaveLength(2245);
    expect(vocab).toHaveLength(2193);
    expect([1, 2, 3].map((b) => rows.filter((r) => r.band === b).length)).toEqual([500, 772, 973]);
    expect(rows.some((r) => (r.band ?? 0) > 3)).toBe(false);
  });

  it('has its own IDs and Thai/POS for every row', () => {
    for (const v of vocab) {
      expect(v.id).toBe(`hsk3-${v.hanzi}`);
      expect(v.quiz_th, v.hanzi).toBeTruthy();
      for (const r of v.readings) {
        expect(r.part_of_speech!.length, `${v.hanzi} ${r.source_id}`).toBeGreaterThan(0);
        expect(r.quiz_th, `${v.hanzi} ${r.source_id}`).toBeTruthy();
      }
    }
  });

  it('produces valid single-answer questions for every word', () => {
    const state = createInitialState();
    const index = buildIndex(hsk3!, state);
    const rng = seededRng(33);
    for (const e of index.words) {
      const q = buildQuestion(e, { index, state, rng });
      expect(countCorrectOptions(q, e), e.hanzi).toBe(1);
      const keys = q.options.flatMap((o) => o.meanings.map((m) => m.replace(/\s/g, '')));
      expect(new Set(keys).size, e.hanzi).toBe(keys.length);
    }
  }, 240_000);
});
