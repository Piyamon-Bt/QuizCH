import { Bookmark, BookmarkCheck, ChevronDown, GitCompareArrows, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useReadyStore } from '../../hooks/useAppStore';
import { computeStatus } from '../../services/progressService';
import type { VocabularyEntry } from '../../types/vocabulary';
import { formatThaiDate } from '../../utils/date';
import { posLabelZh } from '../../utils/pos';
import { SpeakButton } from '../common/SpeakButton';
import { StatusBadge } from '../common/StatusBadge';
import { highlight } from '../quiz/FeedbackPanel';

const SOURCE_LABEL: Record<string, string> = { HSK5: 'HSK 5', BAND5: 'Band 5', HSK30: 'HSK 3.0', PERSONAL: 'ส่วนตัว' };
const SOURCE_TAG: Record<string, string> = { HSK5: 'bg-n-yellow-bg text-n-yellow', BAND5: 'bg-n-purple-bg text-n-purple', HSK30: 'bg-n-blue-bg text-n-blue', PERSONAL: 'bg-n-pink-bg text-n-pink' };
const BAND_TAG = ['', 'bg-n-green-bg text-n-green', 'bg-n-blue-bg text-n-blue', 'bg-n-purple-bg text-n-purple', 'bg-n-orange-bg text-n-orange', 'bg-n-red-bg text-n-red'];

interface Props {
  entry: VocabularyEntry;
  selected: boolean;
  onToggleSelect(): void;
  onCompare(): void;
}

export function WordCard({ entry, selected, onToggleSelect, onCompare }: Props) {
  const { state, index, toggleBookmark, toggleMarkForReview } = useReadyStore();
  const [open, setOpen] = useState(false);
  const p = state.progress[entry.id];
  const status = p ? computeStatus(p, new Date()) : 'new';
  const acc = p && p.attempts ? Math.round((p.correctCount / p.attempts) * 100) : null;
  const related = [...new Set((index.groupsByHanzi.get(entry.hanzi) ?? []).flatMap((g) => g.words).filter((w) => w !== entry.hanzi))];

  return (
    <article className={`card p-5 ${selected ? 'ring-[1.5px] ring-ink' : ''}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggleSelect}
          aria-label={`เลือก ${entry.hanzi}`}
          className="mt-2 h-4 w-4 shrink-0 accent-[var(--color-primary)]"
        />
        <button className="min-w-0 flex-1 text-left" onClick={() => setOpen(!open)} aria-expanded={open}>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="han text-2xl font-bold">{entry.hanzi}</span>
            {entry.traditional && <span className="han text-sm text-muted">{entry.traditional}</span>}
            <span className="font-semibold text-muted">
              {entry.readings.length > 1 ? entry.readings.map((r) => r.pinyin).join(' / ') : entry.pinyin}
            </span>
          </div>
          {posLabelZh(entry.part_of_speech) && <p className="han mt-0.5 text-xs text-muted">{posLabelZh(entry.part_of_speech)}</p>}
          <p className="thai mt-0.5 text-sm">{entry.readings.length > 1 && !!entry.bands ? entry.readings.map((r) => r.quiz_th).join(' / ') : entry.quiz_th}</p>
        </button>
        <div className="flex shrink-0 items-center">
          <SpeakButton text={entry.hanzi} />
          <button
            onClick={() => toggleBookmark(entry.id)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-secondary"
            aria-label={p?.bookmarked ? 'เลิกบุ๊กมาร์ก' : 'บุ๊กมาร์กคำยาก'}
            title={p?.bookmarked ? 'เลิกบุ๊กมาร์ก' : 'บุ๊กมาร์กคำยาก'}
          >
            {p?.bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>
          <ChevronDown size={18} className={`text-muted transition ${open ? 'rotate-180' : ''}`} />
        </div>
      </div>
      <div className="thai mt-2 flex flex-wrap items-center gap-1.5 pl-7 text-xs">
        <StatusBadge status={status} />
        {(entry.bands ?? []).map((b) => (
          <span key={`b${b}`} className={`tag ${BAND_TAG[b] ?? 'bg-n-gray-bg text-n-gray'}`}>Band {b}</span>
        ))}
        {entry.sources.map((s) => (
          <span key={s} className={`tag ${SOURCE_TAG[s] ?? "bg-n-gray-bg text-n-gray"}`}>{SOURCE_LABEL[s] ?? s}</span>
        ))}
        {acc !== null && <span className="text-muted">ถูก {acc}% ({p!.correctCount}/{p!.attempts})</span>}
        {p?.markedForReview && <span className="tag bg-n-red-bg text-n-red">ทำเครื่องหมายทบทวน</span>}
      </div>

      {open && (
        <div className="thai mt-3 space-y-3 border-t border-line pt-3 pl-7 text-sm">
          {entry.readings.length > 1 ? (
            entry.readings.map((r, i) => (
              <p key={r.source_id ?? `${r.pinyin}-${i}`}>
                <b className="text-muted">{r.pinyin}</b>
                {r.band && <span className="tag ml-1.5 bg-n-gray-bg text-n-gray">Band {r.band}</span>}
                {posLabelZh(r.part_of_speech) && <span className="han ml-1.5 text-xs text-muted">{posLabelZh(r.part_of_speech)}</span>} — {r.meaning_th.join(' · ')}
                {r.meaning_en.length > 0 && <span className="block text-xs text-muted">{r.meaning_en.join('; ')}</span>}
              </p>
            ))
          ) : (
            <div>
              <p>{entry.meaning_th.join(' · ')}</p>
              {entry.meaning_en.length > 0 && <p className="text-xs text-muted">{entry.meaning_en.join('; ')}</p>}
            </div>
          )}
          {entry.thai_generated && <p className="text-[11px] text-muted">* คำแปลภาษาไทยถูกสร้างเพิ่มระหว่างพัฒนา (ต้นฉบับไม่มีภาษาไทย)</p>}
          {entry.examples.slice(0, 3).map((ex) => (
            <div key={ex.chinese} className="rounded-md bg-n-gray-bg p-2.5">
              <div className="flex items-start gap-1">
                <p className="han flex-1">{highlight(ex.chinese, entry.hanzi)}</p>
                <SpeakButton text={ex.chinese} label="ฟังประโยค" size={16} />
              </div>
              {ex.pinyin && <p className="text-xs text-muted">{ex.pinyin}</p>}
              {ex.thai && <p className="text-xs">{ex.thai}</p>}
            </div>
          ))}
          {related.length > 0 && (
            <p>
              <span className="text-xs font-semibold text-muted">คำที่เกี่ยวข้อง: </span>
              {related.map((w) => (
                <span key={w} className="han mr-2">{w}</span>
              ))}
            </p>
          )}
          <p className="text-xs text-muted">ทบทวนครั้งถัดไป: {formatThaiDate(p?.nextReviewAt ?? null)}</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn-ghost text-xs" onClick={() => toggleMarkForReview(entry.id)}>
              <RotateCcw size={14} /> {p?.markedForReview ? 'ยกเลิกเครื่องหมายทบทวน' : 'ทำเครื่องหมายให้ทบทวน'}
            </button>
            <button className="btn-ghost text-xs" onClick={onCompare}>
              <GitCompareArrows size={14} /> เปรียบเทียบคำที่เกี่ยวข้อง
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
