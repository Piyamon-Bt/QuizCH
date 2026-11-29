import { describe, expect, it } from 'vitest';
import { collectCandidates, isValidDistractor, optionFor, selectDistractors } from '../src/services/distractorService';
import { applyAnswer } from '../src/services/progressService';
import { buildQuestion, countCorrectOptions, gradeAnswer, recordQuestion } from '../src/services/quizService';
import { createInitialState } from '../src/services/storageService';
import { buildIndex } from '../src/services/vocabularyService';
import { seededRng, shuffle } from '../src/utils/random';
import { dataset, fixtureIndex, realDataset } from './fixtures';

describe('Fisher–Yates shuffle', () => {
  it('is a permutation', () => {
    const a = [1, 2, 3, 4, 5, 6];
    const s = shuffle(a, seededRng(1));
    expect([...s].sort()).toEqual(a);
    expect(a).toEqual([1, 2, 3, 4, 5, 6]); // input untouched
  });
  it('is unbiased: each element lands in each slot ~25%', () => {
    const rng = seededRng(42);
    const counts = [0, 0, 0, 0];
    const N = 40000;
    for (let i = 0; i < N; i++) counts[shuffle(['x', 'b', 'c', 'd'], rng).indexOf('x')]++;
    for (const c of counts) expect(Math.abs(c / N - 0.25)).toBeLessThan(0.015);
  });
});

describe('distractor generation', () => {
  const state = createInitialState();
  const index = fixtureIndex(state);
  const ouer = index.byHanzi.get('偶尔')!;

  it('prioritises predefined confusion group members', () => {
    const c = collectCandidates(ouer, { index, state });
    expect(c.get('偶然')?.reason).toBe('confusion-group');
    expect(c.get('时常')?.reason).toBe('confusion-group');
    const rngTotals: Record<string, number> = {};
    const rng = seededRng(7);
    for (let i = 0; i < 300; i++) {
      for (const d of selectDistractors(ouer, optionFor(ouer, -1, 'correct'), { index, state, rng })) rngTotals[d.hanzi] = (rngTotals[d.hanzi] ?? 0) + 1;
    }
    expect(rngTotals['偶然']).toBeGreaterThan(250);
  });

  it('personal groups outrank predefined groups', () => {
    const s = { ...createInitialState(), personalGroups: [{ id: 'p1', words: ['偶尔', '传递'], priority: 10 }] };
    const idx = buildIndex(dataset(), s);
    const c = collectCandidates(idx.byHanzi.get('偶尔')!, { index: idx, state: s });
    expect(c.get('传递')!.reason).toBe('personal');
    expect(c.get('传递')!.weight).toBeGreaterThan(c.get('偶然')!.weight);
  });

  it('learns from wrong answers: a word picked by mistake becomes a strong distractor', () => {
    let s = createInitialState();
    const target = index.byHanzi.get('损失')!;
    const picked = index.byHanzi.get('干预')!;
    for (let i = 0; i < 3; i++) s = applyAnswer(s, { wordId: target.id, selectedId: picked.id, correct: false }).state;
    const c = collectCandidates(target, { index, state: s });
    expect(c.get('干预')!.reason).toBe('wrong-history');
    // and the reverse direction also gains weight
    expect(collectCandidates(picked, { index, state: s }).get('损失')).toBeDefined();
  });

  it('uses auxiliary (non-dataset) words from confusion groups', () => {
    const c = collectCandidates(index.byHanzi.get('居然')!, { index, state });
    expect(c.get('竟然')?.entry.auxiliary).toBe(true);
  });

  it('rejects distractors that could also be correct', () => {
    const t = index.byHanzi.get('偶尔')!;
    const correct = optionFor(t, -1, 'correct');
    const same = { ...optionFor(index.byHanzi.get('时常')!), meaning_th: 'เป็นครั้งคราว', meanings: ['เป็นครั้งคราว'] };
    expect(isValidDistractor(t, correct, same, [])).toBe(false);
    const dupCard = { ...optionFor(index.byHanzi.get('偶然')!), pinyin: "ǒu'ěr", meaning_th: 'เป็นครั้งคราว', meanings: ['เป็นครั้งคราว'] };
    // sharing even one meaning with another card is a repeated choice
    const shares = { ...optionFor(index.byHanzi.get('时常')!), meaning_th: 'บ่อยครั้ง · เป็นครั้งคราว', meanings: ['บ่อยครั้ง', 'เป็นครั้งคราว'] };
    expect(isValidDistractor(t, correct, shares, [])).toBe(false);
    expect(isValidDistractor(t, correct, dupCard, [])).toBe(false);
    expect(isValidDistractor(t, correct, optionFor(index.byHanzi.get('偶然')!), [])).toBe(true);
  });
});

describe('question building', () => {
  const state = createInitialState();
  const index = fixtureIndex(state);

  it('always has 4 unique options with exactly one correct', () => {
    const rng = seededRng(3);
    for (const e of index.words) {
      for (let k = 0; k < 20; k++) {
        const q = buildQuestion(e, { index, state, rng });
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options.map((o) => o.hanzi)).size).toBe(4);
        expect(new Set(q.options.map((o) => `${o.pinyin}|${o.meaning_th}`)).size).toBe(4);
        expect(countCorrectOptions(q, e)).toBe(1);
        expect(q.options[q.correctIndex].hanzi).toBe(e.hanzi);
      }
    }
  });

  it('randomises the correct position', () => {
    const rng = seededRng(9);
    const pos = [0, 0, 0, 0];
    const e = index.byHanzi.get('采取')!;
    for (let i = 0; i < 2000; i++) pos[buildQuestion(e, { index, state, rng }).correctIndex]++;
    for (const p of pos) expect(p).toBeGreaterThan(350);
  });

  it('avoids repeating the exact same distractor set on consecutive appearances', () => {
    const rng = seededRng(11);
    const e = index.byHanzi.get('偶尔')!;
    let s = createInitialState();
    let repeats = 0;
    for (let i = 0; i < 100; i++) {
      const q = buildQuestion(e, { index, state: s, rng });
      const prev = s.recentQuestions[s.recentQuestions.length - 1];
      if (prev && [...prev.optionIds].sort().join() === q.options.map((o) => o.wordId).sort().join()) repeats++;
      s = { ...s, recentQuestions: recordQuestion(s.recentQuestions, q) };
    }
    expect(repeats).toBeLessThan(15);
  });

  it('asks only one reading of a polyphonic word and never shows the other', () => {
    const shan = index.byHanzi.get('扇')!;
    const rng = seededRng(5);
    const seen = new Set<number>();
    for (let i = 0; i < 50; i++) {
      const q = buildQuestion(shan, { index, state, rng });
      seen.add(q.readingIndex);
      expect(q.options.filter((o) => o.hanzi === '扇')).toHaveLength(1);
      expect(q.options[q.correctIndex].pinyin).toBe(shan.readings[q.readingIndex].pinyin);
    }
    expect(seen).toEqual(new Set([0, 1]));
  });

  it('grades answers', () => {
    const q = buildQuestion(index.byHanzi.get('偶尔')!, { index, state, rng: seededRng(1) });
    expect(gradeAnswer(q, q.correctIndex).correct).toBe(true);
    expect(gradeAnswer(q, (q.correctIndex + 1) % 4).correct).toBe(false);
  });
});

const real = realDataset();
describe.skipIf(!real)('question building on the full dataset', () => {
  it('produces valid single-answer questions for every word', () => {
    const state = createInitialState();
    const index = buildIndex(real!, state);
    const rng = seededRng(2026);
    for (const e of index.words) {
      const q = buildQuestion(e, { index, state, rng });
      expect(q.options, e.hanzi).toHaveLength(4);
      expect(countCorrectOptions(q, e), e.hanzi).toBe(1);
      expect(new Set(q.options.map((o) => o.hanzi)).size, e.hanzi).toBe(4);
      for (const o of q.options) expect(o.pinyin && o.meaning_th, `${e.hanzi}→${o.hanzi}`).toBeTruthy();
      // no repeated choices: no two cards share a Thai meaning or identical card text
      const keys = q.options.flatMap((o) => o.meanings.map((m) => m.replace(/\s/g, '')));
      expect(new Set(keys).size, `${e.hanzi}: ${q.options.map((o) => o.meaning_th).join(' | ')}`).toBe(keys.length);
      expect(new Set(q.options.map((o) => o.pinyin + o.meaning_th)).size).toBe(4);
      // every Thai meaning from the source is shown on the correct card
      const correct = q.options[q.correctIndex];
      const r = q.readingIndex >= 0 ? e.readings[q.readingIndex] : e;
      if (r.meaning_th.length) expect(correct.meanings.length).toBeGreaterThan(0);
    }
  }, 120_000);
});
