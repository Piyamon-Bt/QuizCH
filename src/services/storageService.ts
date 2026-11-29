import { LEARNING_CONFIG, STORAGE_KEY, STORAGE_SCHEMA_VERSION } from '../config';
import type { AppState, Preferences, ProgressExportFile, WordProgress } from '../types/progress';

/** Minimal Storage interface so tests can inject an in-memory store. */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: 'system',
  autoAdvance: false,
  autoAdvanceDelayMs: 1200,
  dailyTarget: LEARNING_CONFIG.defaultDailyTarget,
  newWordsPerDay: LEARNING_CONFIG.defaultNewWordsPerDay,
  speechRate: 0.85,
};

export function createInitialState(): AppState {
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    progress: {},
    wrongAnswers: {},
    combo: { current: 0, best: 0 },
    streak: { current: 0, best: 0, lastActiveDate: null },
    daily: {},
    preferences: { ...DEFAULT_PREFERENCES },
    importedVocabulary: [],
    personalGroups: [],
    recentQuestions: [],
  };
}

export interface LoadResult {
  state: AppState;
  /** set when stored data could not be read; the raw value is backed up under this key */
  recoveredFromCorruption?: string;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const str = (v: unknown): string | null => (typeof v === 'string' ? v : null);

function sanitizeWordProgress(id: string, raw: unknown): WordProgress | null {
  if (!isObj(raw)) return null;
  const status = raw.status;
  return {
    wordId: str(raw.wordId) ?? id,
    attempts: num(raw.attempts),
    correctCount: num(raw.correctCount),
    wrongCount: num(raw.wrongCount),
    consecutiveCorrect: num(raw.consecutiveCorrect),
    lastReviewedAt: str(raw.lastReviewedAt),
    nextReviewAt: str(raw.nextReviewAt),
    masteryLevel: Math.max(0, Math.min(5, num(raw.masteryLevel))),
    status: status === 'learning' || status === 'reviewing' || status === 'mastered' ? status : 'new',
    confusedWith: isObj(raw.confusedWith)
      ? Object.fromEntries(Object.entries(raw.confusedWith).filter(([, v]) => typeof v === 'number')) as Record<string, number>
      : {},
    correctDays: Array.isArray(raw.correctDays) ? raw.correctDays.filter((d): d is string => typeof d === 'string') : [],
    lastWrongAt: str(raw.lastWrongAt),
    bookmarked: raw.bookmarked === true || undefined,
    markedForReview: raw.markedForReview === true || undefined,
  };
}

/**
 * Bring any stored/imported object up to the current schema, filling defaults and
 * discarding malformed parts instead of failing the whole load.
 */
export function sanitizeState(raw: unknown): AppState {
  const base = createInitialState();
  if (!isObj(raw)) return base;
  const migrated = migrate(raw);
  const progress: Record<string, WordProgress> = {};
  if (isObj(migrated.progress)) {
    for (const [id, p] of Object.entries(migrated.progress)) {
      const s = sanitizeWordProgress(id, p);
      if (s) progress[id] = s;
    }
  }
  const combo = isObj(migrated.combo) ? migrated.combo : {};
  const streak = isObj(migrated.streak) ? migrated.streak : {};
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    progress,
    wrongAnswers: isObj(migrated.wrongAnswers) ? (migrated.wrongAnswers as AppState['wrongAnswers']) : {},
    combo: { current: num(combo.current), best: Math.max(num(combo.best), num(combo.current)) },
    streak: { current: num(streak.current), best: num(streak.best), lastActiveDate: str(streak.lastActiveDate) },
    daily: isObj(migrated.daily) ? (migrated.daily as AppState['daily']) : {},
    preferences: { ...DEFAULT_PREFERENCES, ...(isObj(migrated.preferences) ? migrated.preferences : {}) } as Preferences,
    importedVocabulary: Array.isArray(migrated.importedVocabulary) ? (migrated.importedVocabulary as AppState['importedVocabulary']) : [],
    personalGroups: Array.isArray(migrated.personalGroups) ? (migrated.personalGroups as AppState['personalGroups']) : [],
    recentQuestions: Array.isArray(migrated.recentQuestions)
      ? (migrated.recentQuestions as AppState['recentQuestions']).slice(-LEARNING_CONFIG.recentQuestionMemory)
      : [],
  };
}

/** Schema migrations. Add a case per version bump; each step returns the next version's shape. */
function migrate(raw: Record<string, unknown>): Record<string, unknown> {
  let v = num(raw.schemaVersion, 1);
  let cur = raw;
  while (v < STORAGE_SCHEMA_VERSION) {
    // switch (v) { case 1: cur = {...cur, newField: default}; break; }
    v += 1;
  }
  return cur;
}

export function loadState(store: KeyValueStore | null = safeLocalStorage()): LoadResult {
  if (!store) return { state: createInitialState() };
  let raw: string | null = null;
  try {
    raw = store.getItem(STORAGE_KEY);
    if (!raw) return { state: createInitialState() };
    return { state: sanitizeState(JSON.parse(raw)) };
  } catch {
    const backupKey = `${STORAGE_KEY}:corrupted:${Date.now()}`;
    try {
      if (raw) store.setItem(backupKey, raw);
    } catch {
      /* storage full – nothing more we can do */
    }
    return { state: createInitialState(), recoveredFromCorruption: backupKey };
  }
}

export function saveState(state: AppState, store: KeyValueStore | null = safeLocalStorage()): boolean {
  if (!store) return false;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function safeLocalStorage(): KeyValueStore | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const k = '__hsk5_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return window.localStorage;
  } catch {
    return null;
  }
}

export function exportProgress(state: AppState, now = new Date()): string {
  const file: ProgressExportFile = {
    kind: 'hsk5-trainer-progress',
    schemaVersion: STORAGE_SCHEMA_VERSION,
    exportedAt: now.toISOString(),
    state,
  };
  return JSON.stringify(file, null, 1);
}

export type ImportResult = { ok: true; state: AppState } | { ok: false; error: string };

export function parseProgressImport(text: string): ImportResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, error: 'ไฟล์ไม่ใช่ JSON ที่ถูกต้อง' };
  }
  if (!isObj(data) || data.kind !== 'hsk5-trainer-progress' || !isObj(data.state)) {
    return { ok: false, error: 'ไม่ใช่ไฟล์สำรองความคืบหน้าของแอปนี้' };
  }
  if (num(data.schemaVersion, 0) > STORAGE_SCHEMA_VERSION) {
    return { ok: false, error: 'ไฟล์นี้มาจากแอปเวอร์ชันที่ใหม่กว่า' };
  }
  return { ok: true, state: sanitizeState(data.state) };
}

/**
 * Merge an imported backup into the current state without losing either side:
 * per word the more recently reviewed record wins; counters take the max.
 */
export function mergeStates(current: AppState, incoming: AppState): AppState {
  const progress = { ...current.progress };
  for (const [id, p] of Object.entries(incoming.progress)) {
    const mine = progress[id];
    if (!mine || (p.lastReviewedAt ?? '') > (mine.lastReviewedAt ?? '')) progress[id] = p;
  }
  const wrongAnswers = { ...current.wrongAnswers };
  for (const [k, w] of Object.entries(incoming.wrongAnswers)) {
    const mine = wrongAnswers[k];
    wrongAnswers[k] = !mine ? w : { ...mine, count: Math.max(mine.count, w.count), lastAt: mine.lastAt > w.lastAt ? mine.lastAt : w.lastAt };
  }
  const daily = { ...current.daily };
  for (const [d, s] of Object.entries(incoming.daily)) {
    const mine = daily[d];
    daily[d] = !mine || s.answered > mine.answered ? s : mine;
  }
  const importedVocabulary = [...current.importedVocabulary];
  const seen = new Set(importedVocabulary.map((v) => v.hanzi));
  for (const v of incoming.importedVocabulary) if (!seen.has(v.hanzi)) importedVocabulary.push(v);
  const groupKey = (g: { words: string[] }) => [...g.words].sort().join('|');
  const groupSeen = new Set(current.personalGroups.map(groupKey));
  const personalGroups = [...current.personalGroups, ...incoming.personalGroups.filter((g) => !groupSeen.has(groupKey(g)))];
  const newerStreak = (incoming.streak.lastActiveDate ?? '') > (current.streak.lastActiveDate ?? '') ? incoming.streak : current.streak;
  return {
    ...current,
    progress,
    wrongAnswers,
    daily,
    importedVocabulary,
    personalGroups,
    combo: { current: current.combo.current, best: Math.max(current.combo.best, incoming.combo.best) },
    streak: { ...newerStreak, best: Math.max(current.streak.best, incoming.streak.best) },
  };
}

export function downloadJson(filename: string, text: string) {
  const blob = new Blob([text], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
