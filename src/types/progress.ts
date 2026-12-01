import type { ConfusionGroup, VocabularyEntry } from './vocabulary';

export type LearningStatus = 'new' | 'learning' | 'reviewing' | 'mastered';

export interface WordProgress {
  wordId: string;
  attempts: number;
  correctCount: number;
  wrongCount: number;
  consecutiveCorrect: number;
  lastReviewedAt: string | null;
  nextReviewAt: string | null;
  /** 0–5; drives the review interval ladder */
  masteryLevel: number;
  status: LearningStatus;
  /** wrongly selected word id → times */
  confusedWith: Record<string, number>;
  /** distinct local dates (YYYY-MM-DD) with a correct answer */
  correctDays: string[];
  lastWrongAt: string | null;
  bookmarked?: boolean;
  markedForReview?: boolean;
}

export interface WrongAnswerRecord {
  wordId: string;
  selectedId: string;
  count: number;
  lastAt: string;
}

export interface DailyStats {
  date: string;
  answered: number;
  correct: number;
  reviewedWordIds: string[];
  newWords: number;
}

export interface ComboState {
  current: number;
  best: number;
}

export interface StreakState {
  current: number;
  best: number;
  lastActiveDate: string | null;
}

export type ThemePreference = 'system' | 'light' | 'dark';

export interface Preferences {
  theme: ThemePreference;
  autoAdvance: boolean;
  autoAdvanceDelayMs: number;
  dailyTarget: number;
  newWordsPerDay: number;
  speechRate: number;
}

export interface RecentQuestion {
  wordId: string;
  optionIds: string[];
  correctIndex: number;
  at: string;
}

export interface AppState {
  schemaVersion: number;
  progress: Record<string, WordProgress>;
  /** key: `${wordId}|${selectedId}` */
  wrongAnswers: Record<string, WrongAnswerRecord>;
  combo: ComboState;
  streak: StreakState;
  daily: Record<string, DailyStats>;
  preferences: Preferences;
  importedVocabulary: VocabularyEntry[];
  personalGroups: ConfusionGroup[];
  recentQuestions: RecentQuestion[];
}

/** Per-dataset learning data: everything that must stay independent between HSK 4 and HSK 5. */
export interface DatasetProgress {
  progress: Record<string, WordProgress>;
  wrongAnswers: Record<string, WrongAnswerRecord>;
  combo: ComboState;
  daily: Record<string, DailyStats>;
  recentQuestions: RecentQuestion[];
}

/** What is stored in LocalStorage (schema v2). `AppState` is the per-dataset *view* the services work on. */
export interface PersistedState {
  schemaVersion: number;
  activeDataset: string;
  datasets: Record<string, DatasetProgress>;
  streak: StreakState;
  preferences: Preferences;
  importedVocabulary: VocabularyEntry[];
  personalGroups: ConfusionGroup[];
}

export interface ProgressExportFile {
  kind: 'hsk5-trainer-progress';
  schemaVersion: number;
  exportedAt: string;
  state: PersistedState | AppState;
}
