/** Tunable learning parameters. Change here; every service reads from this object. */
export const LEARNING_CONFIG = {
  mastery: {
    minCorrect: 5,
    minConsecutiveCorrect: 3,
    minDistinctDays: 3,
    /** a mistake within this many days counts as "unresolved" */
    recentMistakeDays: 7,
  },
  /** days until next review after the n-th successful review (index 0 = first) */
  reviewIntervalsDays: [1, 3, 7, 14, 30],
  /** wrong answers are re-asked after this many other questions (inclusive range) */
  reinsertAfter: { min: 3, max: 5 },
  /** words answered within the last N questions are not shown again immediately */
  noRepeatWindow: 4,
  /** how many recent question configurations are stored to avoid repeating distractor sets */
  recentQuestionMemory: 300,
  comboMilestones: [5, 10, 20, 50, 100],
  defaultDailyTarget: 40,
  defaultNewWordsPerDay: 15,
} as const;

export const STORAGE_KEY = 'hsk5-trainer:state';
export const STORAGE_SCHEMA_VERSION = 2;
export const PERSONAL_SCHEMA_VERSION = 1;
