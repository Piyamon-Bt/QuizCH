import { useState } from 'react';
import { POS_CODES, POS_LABEL, type PosCode } from '../../utils/pos';

const COMMON: PosCode[] = ['noun', 'verb', 'adjective', 'adverb'];

/** Multi-select part-of-speech chips; empty selection = all vocabulary. */
export function PosFilter({ value, counts, onChange }: { value: PosCode[]; counts: Partial<Record<PosCode, number>>; onChange(v: PosCode[]): void }) {
  const [more, setMore] = useState(value.some((v) => !COMMON.includes(v)));
  const shown = (more ? [...POS_CODES] : COMMON).filter((c) => (counts[c] ?? 0) > 0);
  const toggle = (c: PosCode) => onChange(value.includes(c) ? value.filter((x) => x !== c) : [...value, c]);
  const chip = (active: boolean) =>
    `rounded px-2 py-0.5 text-xs transition-colors ${active ? 'bg-primary text-on-primary' : 'bg-secondary text-ink hover:bg-n-gray-bg'}`;
  return (
    <div className="thai flex flex-wrap items-center gap-1.5" role="group" aria-label="ฝึกตามชนิดของคำ">
      <span className="mr-1 text-xs text-muted">ชนิดคำ:</span>
      <button className={chip(value.length === 0)} aria-pressed={value.length === 0} onClick={() => onChange([])}>
        ทั้งหมด
      </button>
      {shown.map((c) => (
        <button key={c} className={chip(value.includes(c))} aria-pressed={value.includes(c)} onClick={() => toggle(c)} title={POS_LABEL[c].en}>
          <span className="han">{POS_LABEL[c].zh}</span> {POS_LABEL[c].th}
          <span className="ml-1 opacity-60">{(counts[c] ?? 0).toLocaleString()}</span>
        </button>
      ))}
      <button className="text-xs text-primary underline-offset-2 hover:underline" onClick={() => setMore(!more)}>
        {more ? 'ย่อ' : 'เพิ่มเติม'}
      </button>
    </div>
  );
}
