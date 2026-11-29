import { LEARNING_CONFIG } from '../config';
import type { AppState, WordProgress } from '../types/progress';
import type { CustomFilter, PracticeMode } from '../types/quiz';
import type { VocabularyEntry } from '../types/vocabulary';
import { addDays, localDate } from '../utils/date';
import { defaultRng, randomInt, type Rng, weightedSample } from '../utils/random';
import type { VocabularyIndex } from './vocabularyService';

// --------------------------------------------------------------------------- //
// Scheduling
// --------------------------------------------------------------------------- //

/** Interval (days) after the n-th consecutive successful review; n starts at 1. */
export function intervalForSuccess(n: number): number {
  const ladder = LEARNING_CONFIG.reviewIntervalsDays;
  return ladder[Math.min(Math.max(n, 1), ladder.length) - 1];
}

/**
 * Returns new {masteryLevel, nextReviewAt}. masteryLevel counts successful spaced reviews:
 * correct → level+1 and interval ladder 1/3/7/14/30 days; wrong → level drops by 2 and the
 * word is due immediately (the session also re-inserts it after 3–5 questions).
 *
 * A correct answer to a word already reviewed today does not climb the ladder again –
 * otherwise drilling the same word five times in a row would schedule it 30 days out.
 */
export function schedule(prev: WordProgress, correct: boolean, now: Date): Pick<WordProgress, 'masteryLevel' | 'nextReviewAt'> {
  if (!correct) {
    return { masteryLevel: Math.max(0, prev.masteryLevel - 2), nextReviewAt: now.toISOString() };
  }
  const today = localDate(now);
  const alreadyCountedToday = prev.correctDays.includes(today) && prev.masteryLevel > 0;
  const level = alreadyCountedToday ? prev.masteryLevel : Math.min(5, prev.masteryLevel + 1);
  return { masteryLevel: level, nextReviewAt: addDays(now, intervalForSuccess(level)).toISOString() };
}

export function isDue(p: WordProgress | undefined, now: Date): boolean {
  return !!p && p.attempts > 0 && !!p.nextReviewAt && new Date(p.nextReviewAt) <= now;
}

/** "Unresolved" mistake: last wrong answer not yet followed by a later correct-day. */
export function hasUnresolvedMistake(p: WordProgress | undefined, now: Date): boolean {
  if (!p?.lastWrongAt) return false;
  const recent = now.getTime() - new Date(p.lastWrongAt).getTime() < LEARNING_CONFIG.mastery.recentMistakeDays * 86_400_000;
  return recent && p.consecutiveCorrect < LEARNING_CONFIG.mastery.minConsecutiveCorrect;
}

// --------------------------------------------------------------------------- //
// Session queue
// --------------------------------------------------------------------------- //

export interface SessionState {
  mode: PracticeMode;
  questionNumber: number;
  /** ids answered in this session, most recent last */
  history: string[];
  /** wrong answers waiting to be asked again */
  reinsert: Array<{ wordId: string; dueAt: number }>;
  /** fixed word pool for custom / selected-word sessions */
  pool?: string[];
  limit?: number;
}

export function createSession(mode: PracticeMode, opts: { pool?: string[]; limit?: number } = {}): SessionState {
  return { mode, questionNumber: 0, history: [], reinsert: [], pool: opts.pool, limit: opts.limit };
}

export function afterAnswer(session: SessionState, wordId: string, correct: boolean, rng: Rng = defaultRng): SessionState {
  const questionNumber = session.questionNumber + 1;
  let reinsert = session.reinsert.filter((r) => r.wordId !== wordId);
  if (!correct) {
    const { min, max } = LEARNING_CONFIG.reinsertAfter;
    reinsert = [...reinsert, { wordId, dueAt: questionNumber + randomInt(min, max, rng) }];
  }
  return { ...session, questionNumber, history: [...session.history, wordId], reinsert };
}

export function isSessionComplete(session: SessionState): boolean {
  return session.limit !== undefined && session.questionNumber >= session.limit && session.reinsert.length === 0;
}

type Tier = 'overdue' | 'wrong' | 'confused' | 'learning' | 'new' | 'mastered' | 'other';
const DAILY_ORDER: Tier[] = ['overdue', 'wrong', 'confused', 'learning', 'new', 'mastered'];

export function tierOf(e: VocabularyEntry, p: WordProgress | undefined, index: VocabularyIndex, now: Date): Tier {
  if (!p || p.attempts === 0) return 'new';
  if (p.markedForReview) return 'overdue';
  if (p.status === 'mastered') return isDue(p, now) ? 'overdue' : 'mastered';
  if (isDue(p, now)) return 'overdue';
  if (hasUnresolvedMistake(p, now)) return 'wrong';
  const confusedTotal = Object.values(p.confusedWith).reduce((s, n) => s + n, 0);
  if (confusedTotal >= 2 || (p.wrongCount > 0 && index.groupsByHanzi.has(e.hanzi))) return 'confused';
  if (p.status === 'learning') return 'learning';
  return 'other';
}

function matchesMode(mode: PracticeMode, e: VocabularyEntry, p: WordProgress | undefined, index: VocabularyIndex): boolean {
  switch (mode) {
    case 'wrong':
      return !!p && p.wrongCount > 0;
    case 'vs':
      return index.groupsByHanzi.has(e.hanzi) || Object.keys(p?.confusedWith ?? {}).length > 0;
    case 'new':
      return !p || p.attempts === 0;
    case 'mastered':
      return p?.status === 'mastered';
    default:
      return true;
  }
}

function newWordsToday(state: Pick<AppState, 'daily'>, now: Date): number {
  return state.daily[localDate(now)]?.newWords ?? 0;
}

/**
 * Pick the next word id, or null if the mode has nothing to ask.
 * Rules: due re-insertions first; never repeat a word inside the no-repeat window
 * (unless nothing else is available); then mode-specific prioritisation.
 */
export function pickNextWord(
  session: SessionState,
  state: Pick<AppState, 'progress' | 'daily' | 'preferences'>,
  index: VocabularyIndex,
  now: Date = new Date(),
  rng: Rng = defaultRng,
): string | null {
  if (isSessionComplete(session)) return null;
  const recent = new Set(session.history.slice(-LEARNING_CONFIG.noRepeatWindow));
  const last = session.history[session.history.length - 1];

  const dueReinsert = session.reinsert.filter((r) => r.dueAt <= session.questionNumber && r.wordId !== last);
  if (dueReinsert.length) return dueReinsert[0].wordId;
  // When the session limit is reached, flush pending re-insertions before ending.
  if (session.limit !== undefined && session.questionNumber >= session.limit) {
    const pending = session.reinsert.find((r) => r.wordId !== last) ?? session.reinsert[0];
    return pending?.wordId ?? null;
  }

  const poolSet = session.pool ? new Set(session.pool) : null;
  const words = index.words.filter((e) => (!poolSet || poolSet.has(e.id)) && matchesMode(session.mode, e, state.progress[e.id], index));
  if (!words.length) return null;
  const pendingReinsert = new Set(session.reinsert.map((r) => r.wordId));
  let available = words.filter((e) => !recent.has(e.id) && !pendingReinsert.has(e.id));
  if (!available.length) available = words.filter((e) => e.id !== last);
  if (!available.length) return session.mode === 'new' ? null : (session.reinsert[0]?.wordId ?? words[0].id);

  if (session.mode === 'all') {
    // 1) full pass: words never answered correctly, preferring ones not yet asked this session
    const uncovered = available.filter((e) => !(state.progress[e.id]?.correctCount));
    if (uncovered.length) {
      const fresh = uncovered.filter((e) => !session.history.includes(e.id));
      const list = fresh.length ? fresh : uncovered;
      return list[Math.floor(rng() * list.length)].id;
    }
    // 2) everything covered: keep practising, weighted toward due / wrong / confused words
  }

  if (session.mode === 'new') {
    const unseen = available.filter((e) => !session.history.includes(e.id));
    return unseen.length ? unseen[Math.floor(rng() * unseen.length)].id : null;
  }

  if (session.mode === 'daily') {
    const allowNew = newWordsToday(state, now) < state.preferences.newWordsPerDay;
    const byTier = new Map<Tier, VocabularyEntry[]>();
    for (const e of available) {
      const t = tierOf(e, state.progress[e.id], index, now);
      byTier.set(t, [...(byTier.get(t) ?? []), e]);
    }
    for (const t of DAILY_ORDER) {
      if (t === 'new' && !allowNew) continue;
      const list = byTier.get(t);
      if (!list?.length) continue;
      if (t === 'overdue') {
        // most overdue first, randomised among the top few to avoid a rigid order
        list.sort((a, b) => (state.progress[a.id]?.nextReviewAt ?? '').localeCompare(state.progress[b.id]?.nextReviewAt ?? ''));
        return list[Math.floor(rng() * Math.min(5, list.length))].id;
      }
      if (t === 'new') {
        // introduce new words roughly in source order (HSK numbering), with slight randomness
        return list[Math.floor(rng() * Math.min(8, list.length))].id;
      }
      if (t === 'mastered' && rng() > 0.5 && (byTier.get('other')?.length ?? 0) > 0) break;
      return list[Math.floor(rng() * list.length)].id;
    }
    // everything up to date: continue with unlimited practice
  }

  const weights = available.map((e) => ({ item: e.id, weight: practiceWeight(e, state.progress[e.id], index, now, session.mode) }));
  return weightedSample(weights, 1, rng)[0] ?? available[0].id;
}

function practiceWeight(e: VocabularyEntry, p: WordProgress | undefined, index: VocabularyIndex, now: Date, mode: PracticeMode): number {
  if (mode === 'wrong') return 1 + (p?.wrongCount ?? 0) * 2 + (hasUnresolvedMistake(p, now) ? 6 : 0);
  if (mode === 'vs') {
    const personal = (index.groupsByHanzi.get(e.hanzi) ?? []).some((g) => g.personal);
    return 1 + (personal ? 8 : 0) + Object.values(p?.confusedWith ?? {}).reduce((s, n) => s + n, 0) * 3;
  }
  if (mode === 'mastered') return 1 + (isDue(p, now) ? 3 : 0);
  const tier = tierOf(e, p, index, now);
  return { overdue: 8, wrong: 7, confused: 6, learning: 4, new: 2, mastered: 0.5, other: 1.5 }[tier];
}

// --------------------------------------------------------------------------- //
// Custom practice filter
// --------------------------------------------------------------------------- //
export function difficultyOf(p: WordProgress | undefined): 'easy' | 'medium' | 'hard' | null {
  if (!p || p.attempts === 0) return null;
  const acc = p.correctCount / p.attempts;
  if (acc >= 0.85) return 'easy';
  if (acc >= 0.6) return 'medium';
  return 'hard';
}

export function filterWords(index: VocabularyIndex, progress: AppState['progress'], f: Partial<CustomFilter>): string[] {
  const ids = f.wordIds?.length ? new Set(f.wordIds) : null;
  return index.words
    .filter((e) => {
      const p = progress[e.id];
      if (ids && !ids.has(e.id)) return false;
      if (f.sources?.length && !e.sources.some((s) => f.sources!.includes(s))) return false;
      if (f.statuses?.length && !f.statuses.includes(p?.status ?? 'new')) return false;
      if (f.partsOfSpeech?.length && !e.part_of_speech.some((x) => f.partsOfSpeech!.includes(x))) return false;
      if (f.confusionOnly && !index.groupsByHanzi.has(e.hanzi)) return false;
      if (f.difficulty?.length) {
        const d = difficultyOf(p);
        if (!d || !f.difficulty.includes(d)) return false;
      }
      return true;
    })
    .map((e) => e.id);
}
