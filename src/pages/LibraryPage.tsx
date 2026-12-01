import { GitCompareArrows, Plus, Search, X } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import { DatasetSelector } from '../components/common/DatasetSelector';
import { Modal } from '../components/common/Modal';
import { DATASETS } from '../datasets';
import { normalizePosList, POS_CODES, POS_LABEL } from '../utils/pos';
import { PageTitle } from '../components/common/PageTitle';
import { CompareView } from '../components/vocabulary/CompareView';
import { WordCard } from '../components/vocabulary/WordCard';
import { useReadyStore } from '../hooks/useAppStore';
import { computeStatus } from '../services/progressService';
import { pinyinBaseKey } from '../utils/pinyin';

const PAGE = 40;

export function LibraryPage() {
  const { index, state, addPersonalGroup, activeDataset } = useReadyStore();
  const info = DATASETS[activeDataset];
  const [band, setBand] = useState('');
  const [pos, setPos] = useState('');
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [q, setQ] = useState('');
  const query = useDeferredValue(q.trim());
  const [source, setSource] = useState('');
  const [status, setStatus] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[] | null>(null);

  const results = useMemo(() => {
    const now = new Date();
    const qPinyin = pinyinBaseKey(query);
    const isLatin = /^[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s']+$/.test(query);
    return index.words.filter((e) => {
      const p = state.progress[e.id];
      if (source && !e.sources.includes(source as never)) return false;
      if (status && (p ? computeStatus(p, now) : 'new') !== status) return false;
      if (onlyBookmarked && !p?.bookmarked) return false;
      if (onlyWrong && !(p && p.wrongCount > 0)) return false;
      if (band && !(e.bands ?? []).includes(Number(band))) return false;
      if (pos && !normalizePosList([...e.part_of_speech, ...e.readings.flatMap((r) => r.part_of_speech ?? [])]).includes(pos as never)) return false;
      if (!query) return true;
      if (e.hanzi.includes(query) || e.traditional?.includes(query)) return true;
      if (isLatin && qPinyin) {
        const keys = [e.pinyin, ...e.readings.map((r) => r.pinyin)].map(pinyinBaseKey);
        if (keys.some((k) => k.startsWith(qPinyin))) return true;
        if (e.meaning_en.some((m) => m.toLowerCase().includes(query.toLowerCase()))) return true;
        return false;
      }
      return e.quiz_th.includes(query) || e.meaning_th.some((m) => m.includes(query)) || e.readings.some((r) => r.meaning_th.some((m) => m.includes(query)));
    });
  }, [index, state.progress, query, source, status, onlyBookmarked, onlyWrong, band, pos]);

  const toggle = (hanzi: string) => setSelected((s) => (s.includes(hanzi) ? s.filter((x) => x !== hanzi) : [...s, hanzi]));

  return (
    <div className="space-y-4">
      <PageTitle aside={<span className="thai text-sm text-muted">{results.length.toLocaleString()} / {index.words.length.toLocaleString()} คำ</span>}>คลังคำศัพท์</PageTitle>
      <div className="card space-y-3 p-4 sm:p-5">
        <label className="relative block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="input thai pl-9"
            placeholder="ค้นหาด้วยอักษรจีน พินอิน (เช่น ouer) หรือภาษาไทย"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setLimit(PAGE);
            }}
          />
        </label>
        <div className="thai flex flex-wrap items-center gap-2 text-sm">
          <DatasetSelector compact />
          {info.bands.length ? (
            <select className="input w-auto" value={band} onChange={(e) => setBand(e.target.value)} aria-label="Band">
              <option value="">ทุก Band</option>
              {info.bands.map((b) => (
                <option key={b} value={b}>Band {b}</option>
              ))}
            </select>
          ) : (
            <select className="input w-auto" value={source} onChange={(e) => setSource(e.target.value)} aria-label="แหล่งที่มา">
              <option value="">ทุกแหล่ง</option>
              <option value="HSK5">HSK 5</option>
              <option value="BAND5">Band 5</option>
              <option value="PERSONAL">ส่วนตัว</option>
            </select>
          )}
          <select className="input w-auto" value={pos} onChange={(e) => setPos(e.target.value)} aria-label="ชนิดของคำ">
            <option value="">ทุกชนิดคำ</option>
            {POS_CODES.map((c) => (
              <option key={c} value={c}>{POS_LABEL[c].zh} · {POS_LABEL[c].th}</option>
            ))}
          </select>
          <select className="input w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="สถานะ">
            <option value="">ทุกสถานะ</option>
            <option value="new">ใหม่</option>
            <option value="learning">กำลังเรียน</option>
            <option value="reviewing">ทบทวน</option>
            <option value="mastered">จำได้แล้ว</option>
          </select>
          <label className="flex items-center gap-1.5">
            <input type="checkbox" checked={onlyBookmarked} onChange={(e) => setOnlyBookmarked(e.target.checked)} className="h-4 w-4 accent-[var(--color-primary)]" />
            เฉพาะที่บุ๊กมาร์ก
          </label>
          <label className="flex items-center gap-1.5">
            <input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} className="h-4 w-4 accent-[var(--color-primary)]" />
            เคยตอบผิด
          </label>
                  </div>
      </div>

      {selected.length > 0 && (
        <div className="card thai sticky top-3 z-20 flex flex-wrap items-center gap-2 p-3 text-sm">
          <span className="han font-semibold">{selected.join('、')}</span>
          <button className="ml-1 text-muted" onClick={() => setSelected([])} aria-label="ล้างการเลือก">
            <X size={16} />
          </button>
          <div className="ml-auto flex flex-wrap gap-2">
            <button className="btn-ghost text-xs" disabled={selected.length < 2} onClick={() => setCompare(selected)}>
              <GitCompareArrows size={14} /> เปรียบเทียบ
            </button>
            <button
              className="btn-ghost text-xs"
              disabled={selected.length < 2}
              onClick={() => {
                addPersonalGroup(selected, 'สร้างจากคลังคำศัพท์');
                setSelected([]);
              }}
            >
              <Plus size={14} /> สร้างกลุ่ม VS ส่วนตัว
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        {results.slice(0, limit).map((e) => (
          <WordCard
            key={e.id}
            entry={e}
            selected={selected.includes(e.hanzi)}
            onToggleSelect={() => toggle(e.hanzi)}
            onCompare={() => {
              const related = [...new Set((index.groupsByHanzi.get(e.hanzi) ?? []).flatMap((g) => g.words))];
              setCompare(related.length > 1 ? related.slice(0, 4) : [e.hanzi]);
            }}
          />
        ))}
      </div>
      {results.length > limit && (
        <div className="text-center">
          <button className="btn-ghost thai" onClick={() => setLimit(limit + PAGE * 2)}>
            แสดงเพิ่ม ({(results.length - limit).toLocaleString()} คำ)
          </button>
        </div>
      )}
      <Modal open={!!compare} title="เปรียบเทียบคำศัพท์" onClose={() => setCompare(null)}>
        {compare && <CompareView words={compare} />}
      </Modal>
    </div>
  );
}
