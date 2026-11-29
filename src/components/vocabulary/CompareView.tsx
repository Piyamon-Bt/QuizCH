import { useReadyStore } from '../../hooks/useAppStore';
import { resolveHanzi } from '../../services/vocabularyService';
import { SpeakButton } from '../common/SpeakButton';

/** Side-by-side comparison of 2–4 words plus any group explanations covering them. */
export function CompareView({ words }: { words: string[] }) {
  const { index } = useReadyStore();
  const entries = words.map((w) => ({ w, e: resolveHanzi(index, w) }));
  const groups = index.groups.filter((g) => words.filter((w) => g.words.includes(w)).length >= 2);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {entries.map(({ w, e }) => (
          <div key={w} className="rounded-md border border-line p-3">
            <div className="flex items-center gap-2">
              <span className="han text-2xl font-bold">{w}</span>
              {e && <SpeakButton text={w} />}
            </div>
            {e ? (
              <>
                <div className="font-semibold text-muted">{e.readings.length > 1 ? e.readings.map((r) => r.pinyin).join(' / ') : e.pinyin}</div>
                <div className="thai text-sm">{e.meaning_th.slice(0, 3).join(' · ') || e.quiz_th}</div>
                {e.auxiliary && <div className="thai mt-1 text-[11px] text-muted">คำเสริม (ไม่อยู่ในรายการ HSK 5)</div>}
                {e.examples[0] && (
                  <p className="mt-2 text-xs">
                    <span className="han">{e.examples[0].chinese}</span>
                    <span className="thai block text-muted">{e.examples[0].thai}</span>
                  </p>
                )}
              </>
            ) : (
              <div className="thai text-sm text-muted">ไม่มีข้อมูลคำนี้ในชุดข้อมูล</div>
            )}
          </div>
        ))}
      </div>
      {groups.map((g) => (
        <div key={g.id} className="rounded-md bg-surface-2 p-3">
          <div className="thai mb-1 text-xs font-semibold text-muted">ความแตกต่าง{g.personal ? ' (ส่วนตัว)' : ''}</div>
          {g.words.map((w) =>
            g.explanation_th?.[w] ? (
              <p key={w} className="thai text-sm">
                <span className="han mr-2 font-bold">{w}</span>
                {g.explanation_th[w]}
              </p>
            ) : null,
          )}
          {g.reason && <p className="thai mt-1 text-xs text-muted">{g.reason}</p>}
        </div>
      ))}
      {!groups.length && <p className="thai text-xs text-muted">ยังไม่มีคำอธิบายความแตกต่างสำหรับชุดคำนี้</p>}
    </div>
  );
}
