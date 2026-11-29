import { LEARNING_CONFIG } from '../config';
import type { AppState, DailyStats, LearningStatus, WordProgress } from '../types/progress';
import { addDays, daysBetween, localDate } from '../utils/date';
import { hasUnresolvedMistake, isDue, schedule } from './reviewService';
import type { VocabularyIndex } from './vocabularyService';

export function emptyProgress(wordId: string): WordProgress {
  return {
    wordId,
    attempts: 0,
    correctCount: 0,
    wrongCount: 0,
    consecutiveCorrect: 0,
    lastReviewedAt: null,
    nextReviewAt: null,
    masteryLevel: 0,
    status: 'new',
    confusedWith: {},
    correctDays: [],
    lastWrongAt: null,
  };
}

export function meetsMastery(p: WordProgress, now: Date, cfg = LEARNING_CONFIG.mastery): boolean {
  return (
    p.correctCount >= cfg.minCorrect &&
    p.consecutiveCorrect >= cfg.minConsecutiveCorrect &&
    p.correctDays.length >= cfg.minDistinctDays &&
    !hasUnresolvedMistake(p, now)
  );
}

export function computeStatus(p: WordProgress, now: Date): LearningStatus {
  if (p.attempts === 0) return 'new';
  if (meetsMastery(p, now)) return 'mastered';
  if (p.consecutiveCorrect > 0 && p.masteryLevel > 0) return 'reviewing';
  return 'learning';
}

export interface AnswerEvent {
  wordId: string;
  /** id of the option the user picked (equals wordId when correct) */
  selectedId: string;
  correct: boolean;
  now?: Date;
}

export interface AnswerOutcome {
  state: AppState;
  /** combo milestone reached by this answer, if any */
  milestone: number | null;
  wasNew: boolean;
}

/** Pure state transition for one answered question. */
export function applyAnswer(state: AppState, ev: AnswerEvent): AnswerOutcome {
  const now = ev.now ?? new Date();
  const iso = now.toISOString();
  const today = localDate(now);
  const prev = state.progress[ev.wordId] ?? emptyProgress(ev.wordId);
  const wasNew = prev.attempts === 0;

  const sched = schedule(prev, ev.correct, now);
  const next: WordProgress = {
    ...prev,
    attempts: prev.attempts + 1,
    correctCount: prev.correctCount + (ev.correct ? 1 : 0),
    wrongCount: prev.wrongCount + (ev.correct ? 0 : 1),
    consecutiveCorrect: ev.correct ? prev.consecutiveCorrect + 1 : 0,
    lastReviewedAt: iso,
    ...sched,
    correctDays: ev.correct && !prev.correctDays.includes(today) ? [...prev.correctDays, today] : prev.correctDays,
    lastWrongAt: ev.correct ? prev.lastWrongAt : iso,
    confusedWith:
      !ev.correct && ev.selectedId !== ev.wordId
        ? { ...prev.confusedWith, [ev.selectedId]: (prev.confusedWith[ev.selectedId] ?? 0) + 1 }
        : prev.confusedWith,
    markedForReview: ev.correct ? undefined : prev.markedForReview,
  };
  next.status = computeStatus(next, now);

  const wrongAnswers = { ...state.wrongAnswers };
  if (!ev.correct) {
    const key = `${ev.wordId}|${ev.selectedId}`;
    const w = wrongAnswers[key];
    wrongAnswers[key] = { wordId: ev.wordId, selectedId: ev.selectedId, count: (w?.count ?? 0) + 1, lastAt: iso };
  }

  const combo = updateCombo(state.combo, ev.correct);
  const milestone = ev.correct && (LEARNING_CONFIG.comboMilestones as readonly number[]).includes(combo.current) ? combo.current : null;

  const day: DailyStats = state.daily[today] ?? { date: today, answered: 0, correct: 0, reviewedWordIds: [], newWords: 0 };
  const daily = {
    ...state.daily,
    [today]: {
      ...day,
      answered: day.answered + 1,
      correct: day.correct + (ev.correct ? 1 : 0),
      reviewedWordIds: day.reviewedWordIds.includes(ev.wordId) ? day.reviewedWordIds : [...day.reviewedWordIds, ev.wordId],
      newWords: day.newWords + (wasNew ? 1 : 0),
    },
  };

  return {
    state: { ...state, progress: { ...state.progress, [ev.wordId]: next }, wrongAnswers, combo, daily, streak: updateStreak(state.streak, today) },
    milestone,
    wasNew,
  };
}

export function updateCombo(c: AppState['combo'], correct: boolean): AppState['combo'] {
  const current = correct ? c.current + 1 : 0;
  return { current, best: Math.max(c.best, current) };
}

/** Daily learning streak: consecutive local days with at least one answer. */
export function updateStreak(s: AppState['streak'], today: string): AppState['streak'] {
  if (s.lastActiveDate === today) return s;
  const gap = s.lastActiveDate ? daysBetween(s.lastActiveDate, today) : Infinity;
  const current = gap === 1 ? s.current + 1 : 1;
  return { current, best: Math.max(s.best, current), lastActiveDate: today };
}

/** Streak shown to the user: 0 when the last active day is older than yesterday. */
export function displayStreak(s: AppState['streak'], now = new Date()): number {
  if (!s.lastActiveDate) return 0;
  return daysBetween(s.lastActiveDate, localDate(now)) <= 1 ? s.current : 0;
}

export function setFlag(state: AppState, wordId: string, flag: 'bookmarked' | 'markedForReview', value: boolean): AppState {
  const p = state.progress[wordId] ?? emptyProgress(wordId);
  return { ...state, progress: { ...state.progress, [wordId]: { ...p, [flag]: value || undefined } } };
}

// --------------------------------------------------------------------------- //
// Dashboard statistics (always computed from real state)
// --------------------------------------------------------------------------- //
export interface DashboardStats {
  totalVocabulary: number;
  personalWords: number;
  encountered: number;
  correctAtLeastOnce: number;
  learning: number;
  reviewing: number;
  mastered: number;
  unseen: number;
  todayReviewed: number;
  todayAnswered: number;
  todayCorrect: number;
  overallAccuracy: number | null;
  dueForReview: number;
  statusDistribution: Record<LearningStatus, number>;
  activity: Array<{ date: string; answered: number; correct: number; accuracy: number | null }>;
  topConfusions: Array<{ wordId: string; selectedId: string; count: number }>;
}

export function computeStats(state: AppState, index: VocabularyIndex, now = new Date(), days = 14): DashboardStats {
  const dist: Record<LearningStatus, number> = { new: 0, learning: 0, reviewing: 0, mastered: 0 };
  let encountered = 0;
  let correctOnce = 0;
  let attempts = 0;
  let correct = 0;
  let due = 0;
  for (const w of index.words) {
    const p = state.progress[w.id];
    const status = p ? computeStatus(p, now) : 'new';
    dist[status]++;
    if (p && p.attempts > 0) {
      encountered++;
      attempts += p.attempts;
      correct += p.correctCount;
      if (p.correctCount > 0) correctOnce++;
      if (isDue(p, now) || p.markedForReview) due++;
    }
  }
  const today = state.daily[localDate(now)];
  const activity = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = localDate(addDays(now, -i));
    const s = state.daily[d];
    activity.push({ date: d, answered: s?.answered ?? 0, correct: s?.correct ?? 0, accuracy: s && s.answered ? s.correct / s.answered : null });
  }
  const topConfusions = Object.values(state.wrongAnswers)
    .filter((w) => index.byId.has(w.wordId))
    .sort((a, b) => b.count - a.count || b.lastAt.localeCompare(a.lastAt))
    .slice(0, 8)
    .map(({ wordId, selectedId, count }) => ({ wordId, selectedId, count }));
  return {
    totalVocabulary: index.masterCount,
    personalWords: index.words.length - index.masterCount,
    encountered,
    correctAtLeastOnce: correctOnce,
    learning: dist.learning,
    reviewing: dist.reviewing,
    mastered: dist.mastered,
    unseen: dist.new,
    todayReviewed: today?.reviewedWordIds.length ?? 0,
    todayAnswered: today?.answered ?? 0,
    todayCorrect: today?.correct ?? 0,
    overallAccuracy: attempts ? correct / attempts : null,
    dueForReview: due,
    statusDistribution: dist,
    activity,
    topConfusions,
  };
}
