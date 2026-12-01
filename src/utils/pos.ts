/** Part-of-speech taxonomy shared by every dataset. Codes are the stored values. */
export const POS_CODES = [
  'noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'measure word',
  'numeral', 'particle', 'interjection', 'onomatopoeia', 'idiom', 'fixed expression', 'other',
] as const;
export type PosCode = (typeof POS_CODES)[number];

export const POS_LABEL: Record<PosCode, { zh: string; en: string; th: string }> = {
  noun: { zh: '名词', en: 'Noun', th: 'คำนาม' },
  verb: { zh: '动词', en: 'Verb', th: 'คำกริยา' },
  adjective: { zh: '形容词', en: 'Adjective', th: 'คำคุณศัพท์' },
  adverb: { zh: '副词', en: 'Adverb', th: 'คำวิเศษณ์' },
  pronoun: { zh: '代词', en: 'Pronoun', th: 'คำสรรพนาม' },
  preposition: { zh: '介词', en: 'Preposition', th: 'คำบุพบท' },
  conjunction: { zh: '连词', en: 'Conjunction', th: 'คำสันธาน' },
  'measure word': { zh: '量词', en: 'Measure word', th: 'คำลักษณนาม' },
  numeral: { zh: '数词', en: 'Numeral', th: 'คำบอกจำนวน' },
  particle: { zh: '助词', en: 'Particle', th: 'คำช่วย' },
  interjection: { zh: '叹词', en: 'Interjection', th: 'คำอุทาน' },
  onomatopoeia: { zh: '拟声词', en: 'Onomatopoeia', th: 'คำเลียนเสียง' },
  idiom: { zh: '成语', en: 'Idiom', th: 'สำนวนจีน' },
  'fixed expression': { zh: '固定短语', en: 'Fixed expression', th: 'วลีตายตัว' },
  other: { zh: '其他', en: 'Other', th: 'อื่น ๆ' },
};

/** Older labels used by the existing HSK 5 data, mapped for display/filtering only (data is not rewritten). */
const ALIASES: Record<string, PosCode> = {
  phrase: 'fixed expression',
  'auxiliary verb': 'verb',
  measure: 'measure word',
  名词: 'noun', 动词: 'verb', 形容词: 'adjective', 副词: 'adverb', 代词: 'pronoun', 介词: 'preposition',
  连词: 'conjunction', 量词: 'measure word', 数词: 'numeral', 助词: 'particle', 叹词: 'interjection',
  拟声词: 'onomatopoeia', 成语: 'idiom', 固定短语: 'fixed expression', 其他: 'other',
};

export function normalizePos(value: string): PosCode | null {
  if ((POS_CODES as readonly string[]).includes(value)) return value as PosCode;
  return ALIASES[value] ?? null;
}

export function normalizePosList(values: readonly string[] | undefined): PosCode[] {
  const out: PosCode[] = [];
  for (const v of values ?? []) {
    const p = normalizePos(v);
    if (p && !out.includes(p)) out.push(p);
  }
  return out;
}

/** "动词 · 名词" */
export function posLabelZh(values: readonly string[] | undefined): string {
  return normalizePosList(values).map((p) => POS_LABEL[p].zh).join(' · ');
}
