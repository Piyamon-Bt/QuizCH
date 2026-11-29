export type SourceId = 'HSK5' | 'BAND5' | 'PERSONAL';

export interface ExampleSentence {
  chinese: string;
  pinyin?: string | null;
  thai?: string | null;
  /** true when the Thai translation was generated during development rather than taken from a source file */
  thai_generated?: boolean;
}

export interface Reading {
  pinyin: string;
  meaning_en: string[];
  meaning_th: string[];
  quiz_th?: string;
  source: SourceId;
  source_no?: number;
  thai_generated?: boolean;
}

export interface VocabularyEntry {
  id: string;
  hanzi: string;
  traditional: string | null;
  pinyin: string;
  /** short Thai gloss shown on answer cards */
  quiz_th: string;
  meaning_th: string[];
  meaning_en: string[];
  part_of_speech: string[];
  category: string | null;
  level: string;
  sources: SourceId[];
  primary_source: SourceId;
  source_refs?: Partial<Record<SourceId, number[]>>;
  tags: string[];
  examples: ExampleSentence[];
  /** non-empty only for polyphonic headwords; the first item is the primary reading */
  readings: Reading[];
  variants?: string[];
  notes?: string[];
  thai_generated?: boolean;
  /** auxiliary words are distractor/comparison partners and never counted as official vocabulary */
  auxiliary?: boolean;
}

export type ConfusionType = 'semantic' | 'visual' | 'phonetic' | 'collocation' | 'personal';

export interface ConfusionGroup {
  id: string;
  type?: ConfusionType;
  words: string[];
  priority: number;
  explanation_th?: Record<string, string>;
  example_contrast?: ExampleSentence[];
  reason?: string;
  source?: string;
  /** set at runtime for groups coming from personal-vocabulary.json, imports or the library */
  personal?: boolean;
}

export interface ConfusionGroupsFile {
  schemaVersion: number;
  groups: ConfusionGroup[];
}

export interface AuxiliaryWordsFile {
  schemaVersion: number;
  words: Array<Partial<VocabularyEntry> & { hanzi: string; pinyin: string; quiz_th: string }>;
}

export interface VocabularyFile {
  schemaVersion: number;
  count: number;
  vocabulary: VocabularyEntry[];
}

export interface PersonalVocabularyFile {
  schemaVersion: number;
  updatedAt?: string;
  vocabulary: Array<Partial<VocabularyEntry> & { hanzi: string }>;
  confusionGroups: ConfusionGroup[];
}

export interface Metadata {
  schemaVersion: number;
  generatedAt: string;
  totalVocabulary: number;
  sources: Record<string, { file: string; entries: number; uniqueHeadwords: number }>;
  overlap: number;
}
