import { describe, expect, it } from 'vitest';
import { LEARNING_CONFIG } from '../src/config';
import { applyAnswer, computeStats, computeStatus, displayStreak, meetsMastery, updateCombo, updateStreak } from '../src/services/progressService';
import { afterAnswer, createSession, intervalForSuccess, pickNextWord, schedule } from '../src/services/reviewService';
import { createInitialState } from '../src/services/storageService';
import { addDays } from '../src/utils/date';
import { seededRng } from '../src/utils/random';
import { fixtureIndex } from './fixtures';

const id = 'vocab-偶尔';
const other = 'vocab-偶然';
const day = (n: number) => addDays(new Date('2026-11-01T09:00:00'), n);

describe('combo', () => {
  it('increments on correct and resets on wrong, tracking best', () => {
    let c = { current: 0, best: 0 };
    for (let i = 0; i < 5; i++) c = updateCombo(c, true);
    expect(c).toEqual({ current: 5, best: 5 });
    c = updateCombo(c, false);
    expect(c).toEqual({ current: 0, best: 5 });
  });
  it('reports milestones at 5/10/20/50/100', () => {
    let s = createInitialState();
    const hits: number[] = [];
    for (let i = 0; i < 100; i++) {
      const r = applyAnswer(s, { wordId: `vocab-w${i}`, selectedId: `vocab-w${i}`, correct: true, now: day(0) });
      s = r.state;
      if (r.milestone) hits.push(r.milestone);
    }
    expect(hits).toEqual([...LEARNING_CONFIG.comboMilestones]);
  });
});

describe('daily streak (separate from combo)', () => {
  it('counts consecutive days and resets after a gap', () => {
    let s = { current: 0, best: 0, lastActiveDate: null as string | null };
    s = updateStreak(s, '2026-11-01');
    s = updateStreak(s, '2026-11-01');
    s = updateStreak(s, '2026-11-02');
    expect(s.current).toBe(2);
    s = updateStreak(s, '2026-11-05');
    expect(s).toMatchObject({ current: 1, best: 2 });
    expect(displayStreak(s, new Date('2026-11-07T10:00:00'))).toBe(0);
  });
});

describe('spaced repetition', () => {
  it('uses the 1/3/7/14/30 day ladder', () => {
    expect([1, 2, 3, 4, 5, 6].map(intervalForSuccess)).toEqual([1, 3, 7, 14, 30, 30]);
  });
  it('schedules successive daily successes further out', () => {
    let s = createInitialState();
    const gaps: number[] = [];
    let t = day(0);
    for (let i = 0; i < 5; i++) {
      s = applyAnswer(s, { wordId: id, selectedId: id, correct: true, now: t }).state;
      const next = new Date(s.progress[id].nextReviewAt!);
      gaps.push(Math.round((next.getTime() - t.getTime()) / 86_400_000));
      t = next;
    }
    expect(gaps).toEqual([1, 3, 7, 14, 30]);
  });
  it('does not climb the ladder twice on the same day', () => {
    let s = createInitialState();
    s = applyAnswer(s, { wordId: id, selectedId: id, correct: true, now: day(0) }).state;
    s = applyAnswer(s, { wordId: id, selectedId: id, correct: true, now: day(0) }).state;
    expect(s.progress[id].masteryLevel).toBe(1);
  });
  it('wrong answers lower mastery and make the word due now', () => {
    const p = { ...applyAnswer(createInitialState(), { wordId: id, selectedId: id, correct: true, now: day(0) }).state.progress[id], masteryLevel: 4 };
    const r = schedule(p, false, day(3));
    expect(r.masteryLevel).toBe(2);
    expect(new Date(r.nextReviewAt!).getTime()).toBe(day(3).getTime());
  });
});

describe('mastery', () => {
  it('is not reached after a single correct answer', () => {
    const s = applyAnswer(createInitialState(), { wordId: id, selectedId: id, correct: true, now: day(0) }).state;
    expect(s.progress[id].status).toBe('reviewing');
    expect(meetsMastery(s.progress[id], day(0))).toBe(false);
  });
  it('requires ≥5 correct, ≥3 consecutive, ≥3 distinct days and no recent mistakes', () => {
    let s = createInitialState();
    // 5 correct on 2 days → not mastered (days)
    for (const d of [0, 0, 0, 1, 1]) s = applyAnswer(s, { wordId: id, selectedId: id, correct: true, now: day(d) }).state;
    expect(s.progress[id].status).not.toBe('mastered');
    s = applyAnswer(s, { wordId: id, selectedId: id, correct: true, now: day(2) }).state;
    expect(s.progress[id].status).toBe('mastered');
    // a mistake removes mastery
    s = applyAnswer(s, { wordId: id, selectedId: other, correct: false, now: day(3) }).state;
    expect(s.progress[id].status).toBe('learning');
    expect(computeStatus(s.progress[id], day(3))).toBe('learning');
  });
});

describe('answer bookkeeping', () => {
  it('records wrong answers and confusion relationships', () => {
    let s = createInitialState();
    s = applyAnswer(s, { wordId: id, selectedId: other, correct: false, now: day(0) }).state;
    s = applyAnswer(s, { wordId: id, selectedId: other, correct: false, now: day(1) }).state;
    expect(s.progress[id].confusedWith[other]).toBe(2);
    expect(s.wrongAnswers[`${id}|${other}`].count).toBe(2);
    expect(s.combo.current).toBe(0);
  });
  it('dashboard separates coverage from mastery and counts real data', () => {
    const index = fixtureIndex();
    let s = createInitialState();
    s = applyAnswer(s, { wordId: id, selectedId: id, correct: true, now: new Date() }).state;
    s = applyAnswer(s, { wordId: other, selectedId: id, correct: false, now: new Date() }).state;
    const st = computeStats(s, index);
    expect(st.totalVocabulary).toBe(index.words.length);
    expect(st.encountered).toBe(2);
    expect(st.correctAtLeastOnce).toBe(1);
    expect(st.mastered).toBe(0);
    expect(st.overallAccuracy).toBe(0.5);
    expect(st.todayAnswered).toBe(2);
    expect(st.unseen).toBe(index.words.length - 2);
  });
});

describe('session queue', () => {
  const index = fixtureIndex();
  it('re-inserts a wrong word after 3–5 other questions', () => {
    const rng = seededRng(4);
    for (let trial = 0; trial < 30; trial++) {
      let session = createSession('endless');
      let state = createInitialState();
      const first = pickNextWord(session, state, index, new Date(), rng)!;
      state = applyAnswer(state, { wordId: first, selectedId: 'x', correct: false }).state;
      session = afterAnswer(session, first, false, rng);
      let gap = 0;
      for (;;) {
        const nextId = pickNextWord(session, state, index, new Date(), rng)!;
        if (nextId === first) break;
        gap++;
        state = applyAnswer(state, { wordId: nextId, selectedId: nextId, correct: true }).state;
        session = afterAnswer(session, nextId, true, rng);
        expect(gap).toBeLessThanOrEqual(5);
      }
      expect(gap).toBeGreaterThanOrEqual(3);
    }
  });
  it('never shows the same word twice in a row', () => {
    const rng = seededRng(8);
    let session = createSession('endless');
    let state = createInitialState();
    let last = '';
    for (let i = 0; i < 200; i++) {
      const w = pickNextWord(session, state, index, new Date(), rng)!;
      expect(w).not.toBe(last);
      const correct = rng() > 0.3;
      state = applyAnswer(state, { wordId: w, selectedId: correct ? w : 'x', correct }).state;
      session = afterAnswer(session, w, correct, rng);
      last = w;
    }
  });
  it('daily mode serves overdue reviews before new words', () => {
    let state = createInitialState();
    state = applyAnswer(state, { wordId: id, selectedId: id, correct: true, now: day(-10) }).state;
    const next = pickNextWord(createSession('daily'), state, index, new Date(), seededRng(1));
    expect(next).toBe(id);
  });
  it('new mode only serves unseen words; wrong mode only wrong words', () => {
    let state = createInitialState();
    state = applyAnswer(state, { wordId: id, selectedId: other, correct: false }).state;
    const rng = seededRng(2);
    for (let i = 0; i < 20; i++) expect(pickNextWord(createSession('new'), state, index, new Date(), rng)).not.toBe(id);
    expect(pickNextWord(createSession('wrong'), state, index, new Date(), rng)).toBe(id);
  });
  it('supports unlimited practice and finite custom sessions', () => {
    const rng = seededRng(3);
    let s = createSession('custom', { pool: [id, other], limit: 3 });
    let state = createInitialState();
    const asked: string[] = [];
    for (;;) {
      const w = pickNextWord(s, state, index, new Date(), rng);
      if (!w) break;
      asked.push(w);
      state = applyAnswer(state, { wordId: w, selectedId: w, correct: true }).state;
      s = afterAnswer(s, w, true, rng);
    }
    expect(asked).toHaveLength(3);
    expect(asked.every((w) => w === id || w === other)).toBe(true);
  });
});

describe('all-words mode', () => {
  it('asks every word until each has been answered correctly once, retrying wrong ones', () => {
    const index = fixtureIndex();
    const rng = seededRng(12);
    let session = createSession('all');
    let state = createInitialState();
    const seen = new Set<string>();
    let wrongOnce = false;
    for (let guard = 0; guard < 500; guard++) {
      const w = pickNextWord(session, state, index, new Date(), rng);
      if (!w) break;
      seen.add(w);
      const correct = wrongOnce || rng() > 0.3; // some mistakes early on
      if (!correct) wrongOnce = seen.size > 10;
      state = applyAnswer(state, { wordId: w, selectedId: correct ? w : 'x', correct }).state;
      session = afterAnswer(session, w, correct, rng);
    }
    expect(seen.size).toBe(index.words.length);
    for (const e of index.words) expect(state.progress[e.id].correctCount).toBeGreaterThan(0);
    // single-mode app: after full coverage practice continues instead of ending
    expect(pickNextWord(createSession('all'), state, index, new Date(), rng)).not.toBeNull();
  });
});
