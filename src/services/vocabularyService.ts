import { PERSONAL_SCHEMA_VERSION } from '../config';
import { DATASETS, type DatasetId } from '../datasets';
import type { AppState } from '../types/progress';
import type {
  AuxiliaryWordsFile,
  ConfusionGroup,
  ConfusionGroupsFile,
  Metadata,
  PersonalVocabularyFile,
  VocabularyEntry,
  VocabularyFile,
} from '../types/vocabulary';

export interface Dataset {
  id: DatasetId;
  vocabulary: VocabularyEntry[];
  auxiliary: VocabularyEntry[];
  groups: ConfusionGroup[];
  /** groups bundled in public/data/personal-vocabulary.json (repository update path) */
  bundledPersonal: PersonalVocabularyFile;
  metadata: Metadata | null;
}

export interface VocabularyIndex {
  /** every quizzable word: master dataset + personal imports */
  words: VocabularyEntry[];
  /** master dataset count only (the official total) */
  masterCount: number;
  byId: Map<string, VocabularyEntry>;
  byHanzi: Map<string, VocabularyEntry>;
  /** auxiliary distractor words, also resolvable by hanzi */
  auxByHanzi: Map<string, VocabularyEntry>;
  /** all groups, personal first, with `personal` flag set */
  groups: ConfusionGroup[];
  /** hanzi → groups containing it */
  groupsByHanzi: Map<string, ConfusionGroup[]>;
}

export const wordId = (hanzi: string) => `vocab-${hanzi}`;
export const auxId = (hanzi: string) => `aux-${hanzi}`;

type Fetcher = (path: string) => Promise<unknown>;

const defaultFetcher: Fetcher = async (path) => {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
};

export async function loadDataset(id: DatasetId = 'hsk5', fetcher: Fetcher = defaultFetcher): Promise<Dataset> {
  const [vocab, groups, personal, aux, meta] = await Promise.all([
    fetcher(DATASETS[id].file) as Promise<VocabularyFile>,
    fetcher('/data/confusion-groups.json').catch(() => ({ schemaVersion: 1, groups: [] })) as Promise<ConfusionGroupsFile>,
    fetcher('/data/personal-vocabulary.json').catch(() => emptyPersonal()) as Promise<PersonalVocabularyFile>,
    fetcher('/data/auxiliary-words.json').catch(() => ({ schemaVersion: 1, words: [] })) as Promise<AuxiliaryWordsFile>,
    (id === 'hsk5' ? fetcher('/data/metadata.json').catch(() => null) : Promise.resolve(null)) as Promise<Metadata | null>,
  ]);
  return {
    id,
    vocabulary: vocab.vocabulary,
    auxiliary: aux.words.map((w) => normalizeEntry({ ...w, auxiliary: true }, 'aux')),
    groups: groups.groups,
    bundledPersonal: personal,
    metadata: meta,
  };
}

export function emptyPersonal(): PersonalVocabularyFile {
  return { schemaVersion: PERSONAL_SCHEMA_VERSION, updatedAt: new Date().toISOString().slice(0, 10), vocabulary: [], confusionGroups: [] };
}

/** Fill defaults so partial (imported / auxiliary) entries satisfy VocabularyEntry. */
export function normalizeEntry(e: Partial<VocabularyEntry> & { hanzi: string }, kind: 'aux' | 'personal'): VocabularyEntry {
  const hanzi = e.hanzi.normalize('NFC').replace(/\s+/g, '');
  const meaningTh = e.meaning_th ?? (e.quiz_th ? [e.quiz_th] : []);
  return {
    id: kind === 'aux' ? auxId(hanzi) : wordId(hanzi),
    hanzi,
    traditional: e.traditional ?? null,
    pinyin: e.pinyin ?? '',
    quiz_th: e.quiz_th ?? meaningTh[0] ?? '',
    meaning_th: meaningTh,
    meaning_en: e.meaning_en ?? [],
    part_of_speech: e.part_of_speech ?? [],
    category: e.category ?? null,
    level: e.level ?? (kind === 'aux' ? 'AUX' : 'PERSONAL'),
    sources: e.sources ?? [kind === 'aux' ? 'PERSONAL' : 'PERSONAL'],
    primary_source: e.primary_source ?? 'PERSONAL',
    tags: e.tags ?? [],
    examples: e.examples ?? [],
    readings: e.readings ?? [],
    variants: e.variants ?? [],
    notes: e.notes ?? [],
    thai_generated: e.thai_generated ?? false,
    auxiliary: kind === 'aux' ? true : undefined,
  };
}

export const groupKey = (g: { words: string[] }) => [...new Set(g.words)].sort().join('|');

export function buildIndex(dataset: Dataset, state: Pick<AppState, 'importedVocabulary' | 'personalGroups'>): VocabularyIndex {
  const byId = new Map<string, VocabularyEntry>();
  const byHanzi = new Map<string, VocabularyEntry>();
  const words: VocabularyEntry[] = [];
  const add = (e: VocabularyEntry) => {
    if (byHanzi.has(e.hanzi)) return; // never duplicate a headword
    byId.set(e.id, e);
    byHanzi.set(e.hanzi, e);
    words.push(e);
  };
  dataset.vocabulary.forEach(add);
  const masterCount = words.length;
  dataset.bundledPersonal.vocabulary.forEach((v) => add(normalizeEntry(v, 'personal')));
  state.importedVocabulary.forEach((v) => add(normalizeEntry(v, 'personal')));

  const auxByHanzi = new Map<string, VocabularyEntry>();
  for (const a of dataset.auxiliary) {
    if (!byHanzi.has(a.hanzi)) {
      auxByHanzi.set(a.hanzi, a);
      byId.set(a.id, a);
    }
  }

  const seen = new Set<string>();
  const groups: ConfusionGroup[] = [];
  const pushGroup = (g: ConfusionGroup, personal: boolean) => {
    const k = groupKey(g);
    if (g.words.length < 2 || seen.has(k)) return;
    seen.add(k);
    groups.push({ ...g, personal });
  };
  state.personalGroups.forEach((g) => pushGroup(g, true));
  dataset.bundledPersonal.confusionGroups.forEach((g) => pushGroup(g, true));
  dataset.groups.forEach((g) => pushGroup(g, false));

  const groupsByHanzi = new Map<string, ConfusionGroup[]>();
  for (const g of groups) {
    for (const w of g.words) {
      const list = groupsByHanzi.get(w) ?? [];
      list.push(g);
      groupsByHanzi.set(w, list);
    }
  }
  return { words, masterCount, byId, byHanzi, auxByHanzi, groups, groupsByHanzi };
}

/** Resolve a hanzi to a quizzable or auxiliary entry. */
export function resolveHanzi(index: VocabularyIndex, hanzi: string): VocabularyEntry | undefined {
  return index.byHanzi.get(hanzi) ?? index.auxByHanzi.get(hanzi);
}

// --------------------------------------------------------------------------- //
// Personal vocabulary import / export
// --------------------------------------------------------------------------- //
export type PersonalValidation =
  | { ok: true; file: PersonalVocabularyFile; warnings: string[] }
  | { ok: false; errors: string[] };

const HAN_ONLY = /^[㐀-鿿]+$/;

export function validatePersonalFile(data: unknown): PersonalValidation {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (typeof data !== 'object' || data === null) return { ok: false, errors: ['ไฟล์ต้องเป็น JSON object'] };
  const d = data as Record<string, unknown>;
  if (typeof d.schemaVersion !== 'number') errors.push('ไม่มี schemaVersion');
  else if (d.schemaVersion > PERSONAL_SCHEMA_VERSION) errors.push(`schemaVersion ${d.schemaVersion} ใหม่กว่าที่แอปรองรับ`);
  const vocab = d.vocabulary ?? [];
  const groups = d.confusionGroups ?? [];
  if (!Array.isArray(vocab)) errors.push('vocabulary ต้องเป็น array');
  if (!Array.isArray(groups)) errors.push('confusionGroups ต้องเป็น array');
  if (errors.length) return { ok: false, errors };

  const cleanVocab: PersonalVocabularyFile['vocabulary'] = [];
  (vocab as unknown[]).forEach((v, i) => {
    const e = v as Record<string, unknown>;
    const hanzi = typeof e?.hanzi === 'string' ? e.hanzi.replace(/\s+/g, '') : '';
    if (!HAN_ONLY.test(hanzi)) return errors.push(`vocabulary[${i}]: hanzi ไม่ถูกต้อง`);
    if (typeof e.pinyin !== 'string' || !e.pinyin) return errors.push(`vocabulary[${i}] (${hanzi}): ต้องมี pinyin`);
    const th = Array.isArray(e.meaning_th) ? e.meaning_th.filter((x) => typeof x === 'string') : [];
    if (!th.length && typeof e.quiz_th !== 'string') return errors.push(`vocabulary[${i}] (${hanzi}): ต้องมี meaning_th หรือ quiz_th`);
    cleanVocab.push({ ...(e as object), hanzi } as PersonalVocabularyFile['vocabulary'][number]);
  });
  const cleanGroups: ConfusionGroup[] = [];
  (groups as unknown[]).forEach((g, i) => {
    const x = g as Record<string, unknown>;
    const words = Array.isArray(x?.words) ? x.words.filter((w): w is string => typeof w === 'string' && HAN_ONLY.test(w)) : [];
    if (new Set(words).size < 2) return errors.push(`confusionGroups[${i}]: ต้องมีอย่างน้อย 2 คำ`);
    cleanGroups.push({
      id: typeof x.id === 'string' ? x.id : `personal-${groupKey({ words })}`,
      type: 'personal',
      words: [...new Set(words)],
      priority: typeof x.priority === 'number' ? x.priority : 10,
      explanation_th: typeof x.explanation_th === 'object' && x.explanation_th ? (x.explanation_th as Record<string, string>) : {},
      reason: typeof x.reason === 'string' ? x.reason : undefined,
      source: typeof x.source === 'string' ? x.source : undefined,
    });
  });
  if (errors.length) return { ok: false, errors };
  if (!cleanVocab.length && !cleanGroups.length) warnings.push('ไฟล์ไม่มีคำศัพท์หรือกลุ่มคำ');
  return {
    ok: true,
    warnings,
    file: { schemaVersion: d.schemaVersion as number, updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : undefined, vocabulary: cleanVocab, confusionGroups: cleanGroups },
  };
}

export interface ImportPreview {
  newWords: string[];
  existingWords: string[];
  newGroups: ConfusionGroup[];
  duplicateGroups: number;
  /** group words that are neither in the dataset nor in the file (will still be kept as comparison partners) */
  unknownGroupWords: string[];
}

export function previewPersonalImport(file: PersonalVocabularyFile, index: VocabularyIndex): ImportPreview {
  const newWords: string[] = [];
  const existingWords: string[] = [];
  for (const v of file.vocabulary) (index.byHanzi.has(v.hanzi) ? existingWords : newWords).push(v.hanzi);
  const keys = new Set(index.groups.filter((g) => g.personal).map(groupKey));
  const newGroups = file.confusionGroups.filter((g) => !keys.has(groupKey(g)));
  const fileWords = new Set(file.vocabulary.map((v) => v.hanzi));
  const unknownGroupWords = [
    ...new Set(file.confusionGroups.flatMap((g) => g.words).filter((w) => !resolveHanzi(index, w) && !fileWords.has(w))),
  ];
  return { newWords, existingWords, newGroups, duplicateGroups: file.confusionGroups.length - newGroups.length, unknownGroupWords };
}

/** Pure merge: returns the new importedVocabulary / personalGroups. Progress is untouched. */
export function mergePersonalImport(
  state: Pick<AppState, 'importedVocabulary' | 'personalGroups'>,
  file: PersonalVocabularyFile,
  index: VocabularyIndex,
): Pick<AppState, 'importedVocabulary' | 'personalGroups'> {
  const importedVocabulary = [...state.importedVocabulary];
  const have = new Set([...index.byHanzi.keys(), ...importedVocabulary.map((v) => v.hanzi)]);
  for (const v of file.vocabulary) {
    if (have.has(v.hanzi)) continue;
    have.add(v.hanzi);
    importedVocabulary.push(normalizeEntry({ ...v, sources: ['PERSONAL'], primary_source: 'PERSONAL' }, 'personal'));
  }
  const keys = new Set(state.personalGroups.map(groupKey));
  const personalGroups = [...state.personalGroups];
  for (const g of file.confusionGroups) {
    const k = groupKey(g);
    if (keys.has(k)) continue;
    keys.add(k);
    personalGroups.push({ ...g, type: 'personal', personal: true });
  }
  return { importedVocabulary, personalGroups };
}

export function exportPersonal(state: Pick<AppState, 'importedVocabulary' | 'personalGroups'>, now = new Date()): PersonalVocabularyFile {
  return {
    schemaVersion: PERSONAL_SCHEMA_VERSION,
    updatedAt: now.toISOString().slice(0, 10),
    vocabulary: state.importedVocabulary.map(({ id: _id, auxiliary: _a, ...rest }) => rest),
    confusionGroups: state.personalGroups.map(({ personal: _p, ...g }) => g),
  };
}

/** The displayable reading for an entry (primary unless index given). */
export function readingOf(e: VocabularyEntry, readingIndex = -1): { pinyin: string; quiz_th: string; meaning_th: string[]; meaning_en: string[] } {
  if (readingIndex >= 0 && e.readings[readingIndex]) {
    const r = e.readings[readingIndex];
    return { pinyin: r.pinyin, quiz_th: r.quiz_th || r.meaning_th[0] || e.quiz_th, meaning_th: r.meaning_th, meaning_en: r.meaning_en };
  }
  // HSK 3.0 entries keep one sense per official row; without a chosen sense, show the first
  if (e.bands && e.readings.length > 1) return readingOf(e, 0);
  return { pinyin: e.pinyin, quiz_th: e.quiz_th, meaning_th: e.meaning_th, meaning_en: e.meaning_en };
}
