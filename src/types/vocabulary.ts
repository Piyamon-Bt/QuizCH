export type SourceId = 'HSK5' | 'BAND5' | 'HSK30' | 'PERSONAL';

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
  /** HSK 3.0 datasets: per-reading/sense data */
  source_id?: string;
  band?: number;
  part_of_speech?: string[];
  pos_uncertain?: boolean;
  traditional?: string | null;
  official_entry?: string;
  official_pinyin?: string;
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
  /** HSK5/BAND5: entry numbers; HSK30: CSV row ids (e.g. "hsk30-b1-0001") */
  source_refs?: Partial<Record<SourceId, Array<number | string>>>;
  tags: string[];
  examples: ExampleSentence[];
  /** non-empty only for polyphonic headwords; the first item is the primary reading */
  readings: Reading[];
  variants?: string[];
  notes?: string[];
  thai_generated?: boolean;
  /** auxiliary words are distractor/comparison partners and never counted as official vocabulary */
  auxiliary?: boolean;
  /** dataset the entry belongs to (absent for the original HSK 5 file) */
  dataset?: string;
  /** lowest official HSK 3.0 band, and every band the headword appears in */
  band?: number;
  bands?: number[];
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
  dataset?: string;
  rowCount?: number;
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
