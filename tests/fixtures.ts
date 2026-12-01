import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createInitialState } from '../src/services/storageService';
import { buildIndex, type Dataset, emptyPersonal, normalizeEntry } from '../src/services/vocabularyService';
import type { ConfusionGroup, VocabularyEntry } from '../src/types/vocabulary';

export function word(hanzi: string, pinyin: string, quiz_th: string, extra: Partial<VocabularyEntry> = {}): VocabularyEntry {
  return {
    ...normalizeEntry({ hanzi, pinyin, quiz_th, meaning_th: [quiz_th], ...extra }, 'personal'),
    sources: ['HSK5'],
    primary_source: 'HSK5',
    level: 'HSK5',
    ...extra,
  };
}

export const WORDS: VocabularyEntry[] = [
  word('偶尔', "ǒu'ěr", 'เป็นครั้งคราว', { part_of_speech: ['adverb'], category: 'time-frequency' }),
  word('偶然', 'ǒurán', 'โดยบังเอิญ', { part_of_speech: ['adverb'], category: 'time-frequency' }),
  word('居然', 'jūrán', 'อย่างไม่คาดคิด', { part_of_speech: ['adverb'], category: 'evaluation-quality' }),
  word('时常', 'shícháng', 'บ่อยครั้ง', { part_of_speech: ['adverb'], category: 'time-frequency' }),
  word('采取', 'cǎiqǔ', 'ใช้ (มาตรการ)', { part_of_speech: ['verb'] }),
  word('采用', 'cǎiyòng', 'นำมาใช้', { part_of_speech: ['verb'] }),
  word('反映', 'fǎnyìng', 'สะท้อน', { part_of_speech: ['verb'] }),
  word('反应', 'fǎnyìng', 'ปฏิกิริยา', { part_of_speech: ['noun'] }),
  word('逐渐', 'zhújiàn', 'ค่อยๆ (เป็นธรรมชาติ)', { part_of_speech: ['adverb'] }),
  word('逐步', 'zhúbù', 'ทีละขั้น', { part_of_speech: ['adverb'] }),
  word('扇', 'shān', 'พัด / ตบ', {
    readings: [
      { pinyin: 'shān', meaning_en: ['to fan'], meaning_th: ['พัด', 'ตบ'], quiz_th: 'พัด / ตบ', source: 'BAND5' },
      { pinyin: 'shàn', meaning_en: ['measure word for doors'], meaning_th: ['บาน'], quiz_th: 'บาน (ลักษณนามประตู)', source: 'BAND5' },
    ],
  }),
  word('损失', 'sǔnshī', 'ความสูญเสีย', { part_of_speech: ['noun'] }),
  word('损害', 'sǔnhài', 'ทำความเสียหาย', { part_of_speech: ['verb'] }),
  word('期望', 'qīwàng', 'ความคาดหวัง'),
  word('愿望', 'yuànwàng', 'ความปรารถนา'),
  word('传达', 'chuándá', 'ถ่ายทอด (ข้อความ)'),
  word('传递', 'chuándì', 'ส่งต่อ'),
  word('干扰', 'gānrǎo', 'รบกวน'),
  word('干预', 'gānyù', 'แทรกแซง'),
  word('调节', 'tiáojié', 'ปรับ (ให้สมดุล)'),
];

export const GROUPS: ConfusionGroup[] = [
  { id: 'g1', type: 'semantic', words: ['偶尔', '偶然', '时常'], priority: 5, explanation_th: { 偶尔: 'ความถี่', 偶然: 'บังเอิญ', 时常: 'บ่อย' } },
  { id: 'g2', type: 'semantic', words: ['采取', '采用'], priority: 5 },
  { id: 'g3', type: 'phonetic', words: ['反映', '反应'], priority: 6 },
  { id: 'g4', type: 'semantic', words: ['居然', '竟然'], priority: 5 },
];

export const AUX: VocabularyEntry[] = [normalizeEntry({ hanzi: '竟然', pinyin: 'jìngrán', quiz_th: 'คาดไม่ถึงเลยว่า' }, 'aux')];

export function dataset(extra: Partial<Dataset> = {}): Dataset {
  return { id: 'hsk5', vocabulary: WORDS, auxiliary: AUX, groups: GROUPS, bundledPersonal: emptyPersonal(), metadata: null, ...extra };
}

export function fixtureIndex(state = createInitialState(), ds = dataset()) {
  return buildIndex(ds, state);
}

/** The real generated dataset (skips gracefully if the data pipeline has not been run). */
export function realDataset(id: 'hsk5' | 'hsk3' | 'hsk4' | 'hsk5v3' = 'hsk5'): Dataset | null {
  const dir = resolve(__dirname, '../public/data');
  const file = id === 'hsk5' ? 'vocabulary.json' : `${id}/vocabulary.json`;
  if (!existsSync(resolve(dir, file))) return null;
  const read = (f: string) => JSON.parse(readFileSync(resolve(dir, f), 'utf8'));
  const groups = existsSync(resolve(dir, 'confusion-groups.json')) ? read('confusion-groups.json').groups : [];
  const aux = existsSync(resolve(dir, 'auxiliary-words.json'))
    ? read('auxiliary-words.json').words.map((w: VocabularyEntry) => normalizeEntry({ ...w }, 'aux'))
    : [];
  return { id, vocabulary: read(file).vocabulary, auxiliary: aux, groups, bundledPersonal: read('personal-vocabulary.json'), metadata: id === 'hsk5' ? read('metadata.json') : null };
}
