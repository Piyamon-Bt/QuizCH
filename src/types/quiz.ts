export type PracticeMode = 'daily' | 'all' | 'endless' | 'wrong' | 'vs' | 'new' | 'mastered' | 'custom';

export interface AnswerOption {
  /** word id (or aux id) whose pinyin/meaning this card shows */
  wordId: string;
  hanzi: string;
  pinyin: string;
  /** every Thai meaning from the source file, joined for display */
  meaning_th: string;
  /** the individual Thai meanings (used for duplicate checks) */
  meanings: string[];
  /** why this distractor was picked (for debugging / tests) */
  reason: DistractorReason | 'correct';
}

export type DistractorReason =
  | 'personal'
  | 'wrong-history'
  | 'confusion-group'
  | 'similar-meaning'
  | 'similar-character'
  | 'similar-pinyin'
  | 'same-category'
  | 'random';

export interface Question {
  wordId: string;
  hanzi: string;
  /** index into the word's readings when the headword is polyphonic, else -1 */
  readingIndex: number;
  options: AnswerOption[];
  correctIndex: number;
}

export interface CustomFilter {
  sources: string[];
  statuses: string[];
  difficulty: Array<'easy' | 'medium' | 'hard'>;
  partsOfSpeech: string[];
  confusionOnly: boolean;
  wordIds?: string[];
  limit: number;
}

export interface SessionConfig {
  mode: PracticeMode;
  filter?: Partial<CustomFilter>;
  /** undefined = unlimited */
  limit?: number;
}
