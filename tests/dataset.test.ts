import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { realDataset } from './fixtures';

const ds = realDataset();
const audit = JSON.parse(readFileSync(resolve(__dirname, '../reports/vocabulary-audit.json'), 'utf8'));

describe.skipIf(!ds)('generated vocabulary dataset', () => {
  const vocab = ds!.vocabulary;
  const byHanzi = new Map(vocab.map((v) => [v.hanzi, v]));

  it('contains every unique headword: unique HSK5 + unique BAND5 − overlap', () => {
    const { hsk5, band5, merge } = audit;
    expect(hsk5.extracted_entries).toBe(1300);
    expect(band5.extracted_entries).toBe(1071);
    expect(merge.formula_result).toBe(hsk5.unique_headwords + band5.unique_headwords - merge.overlapping_headwords);
    expect(vocab.length).toBe(merge.formula_result);
    expect(merge.every_extracted_entry_accounted_for).toBe(true);
    expect(audit.blocking_problems).toEqual([]);
  });

  it('accounts for every numbered source entry exactly once', () => {
    const refs = { HSK5: new Set<number>(), BAND5: new Set<number>() };
    for (const v of vocab) for (const [src, nos] of Object.entries(v.source_refs ?? {})) for (const n of nos!) refs[src as "HSK5" | "BAND5"].add(Number(n));
    expect(refs.HSK5.size).toBe(1300);
    expect(refs.BAND5.size).toBe(1071);
  });

  it('has unique, stable ids derived from the headword', () => {
    const ids = new Set(vocab.map((v) => v.id));
    expect(ids.size).toBe(vocab.length);
    for (const v of vocab) expect(v.id).toBe(`vocab-${v.hanzi}`);
  });

  it('keeps the HSK 5 entry as primary source on overlap', () => {
    const overlap = vocab.filter((v) => v.sources.includes('HSK5') && v.sources.includes('BAND5'));
    expect(overlap.length).toBe(audit.merge.overlapping_headwords);
    for (const v of overlap) expect(v.primary_source).toBe('HSK5');
    // HSK pinyin kept, not Band-5 tone-sandhi spelling
    expect(byHanzi.get('一旦')!.pinyin).toBe('yīdàn');
    expect(byHanzi.get('元旦')!.pinyin).toBe('yuándàn');
  });

  it('preserves multiple pronunciations under one headword', () => {
    const shan = byHanzi.get('扇')!;
    expect(shan.readings.map((r) => r.pinyin)).toEqual(['shān', 'shàn']);
    expect(shan.source_refs!.BAND5).toEqual([644, 645]);
    const tu = byHanzi.get('吐')!;
    expect(tu.readings.map((r) => r.pinyin)).toEqual(['tǔ', 'tù']);
    for (const r of [...shan.readings, ...tu.readings]) expect(r.quiz_th).toBeTruthy();
  });

  it('marks Band-5-only words with generated Thai and never leaves Thai empty', () => {
    for (const v of vocab) {
      expect(v.quiz_th, v.hanzi).toBeTruthy();
      expect(v.meaning_th.length, v.hanzi).toBeGreaterThan(0);
      if (v.primary_source === 'BAND5') expect(v.thai_generated).toBe(true);
    }
  });

  it('strips annotations from Band-5 headwords', () => {
    for (const h of ['称', '打', '封', '怪', '刻', '牛', '签', '一下儿', '差点儿', '品']) expect(byHanzi.has(h), h).toBe(true);
    for (const v of vocab) expect(v.hanzi).toMatch(/^[㐀-鿿]+$/);
  });

  it('gives every example sentence Thai and pinyin', () => {
    for (const v of vocab) for (const ex of v.examples) {
      expect(ex.thai, v.hanzi).toBeTruthy();
      expect(ex.pinyin, v.hanzi).toBeTruthy();
      expect(ex.chinese.includes(v.hanzi) || v.variants?.some((x) => ex.chinese.includes(x)), `${v.hanzi}: ${ex.chinese}`).toBe(true);
    }
  });

  it('confusion groups reference known words with explanations', () => {
    const aux = new Set(ds!.auxiliary.map((a) => a.hanzi));
    const ids = new Set<string>();
    for (const g of ds!.groups) {
      expect(ids.has(g.id)).toBe(false);
      ids.add(g.id);
      expect(g.words.length).toBeGreaterThanOrEqual(2);
      for (const w of g.words) {
        expect(byHanzi.has(w) || aux.has(w), `${g.id}: ${w}`).toBe(true);
        expect(g.explanation_th?.[w], `${g.id}: ${w}`).toBeTruthy();
      }
    }
    for (const a of ds!.auxiliary) expect(byHanzi.has(a.hanzi)).toBe(false);
  });
});
