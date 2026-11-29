import { XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EmptyState } from '../components/common/EmptyState';
import { Modal } from '../components/common/Modal';
import { PageTitle } from '../components/common/PageTitle';
import { StatusBadge } from '../components/common/StatusBadge';
import { CompareView } from '../components/vocabulary/CompareView';
import { useReadyStore } from '../hooks/useAppStore';
import { computeStatus } from '../services/progressService';
import { formatThaiDate } from '../utils/date';

export function WrongBankPage() {
  const { state, index } = useReadyStore();
  const [compare, setCompare] = useState<string[] | null>(null);
  const rows = useMemo(() => {
    const byWord = new Map<string, { wordId: string; total: number; lastAt: string; picks: Array<{ id: string; count: number }> }>();
    for (const w of Object.values(state.wrongAnswers)) {
      const r = byWord.get(w.wordId) ?? { wordId: w.wordId, total: 0, lastAt: '', picks: [] };
      r.total += w.count;
      r.lastAt = r.lastAt > w.lastAt ? r.lastAt : w.lastAt;
      r.picks.push({ id: w.selectedId, count: w.count });
      byWord.set(w.wordId, r);
    }
    return [...byWord.values()].filter((r) => index.byId.has(r.wordId)).sort((a, b) => b.lastAt.localeCompare(a.lastAt));
  }, [state.wrongAnswers, index]);

  if (!rows.length)
    return (
      <EmptyState icon={<XCircle size={36} />} title="ยังไม่มีคำที่ตอบผิด">
        ทุกครั้งที่ตอบผิด คำนั้นและคำที่คุณเลือกผิดจะถูกบันทึกที่นี่
      </EmptyState>
    );

  return (
    <div className="space-y-4">
      <PageTitle aside={<span className="thai text-sm text-muted">{rows.length} คำ · คำเหล่านี้ถูกนำกลับมาถามบ่อยขึ้นในการฝึก</span>}>คำที่ตอบผิด</PageTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((r) => {
          const e = index.byId.get(r.wordId)!;
          const p = state.progress[r.wordId];
          const groups = index.groupsByHanzi.get(e.hanzi) ?? [];
          return (
            <article key={r.wordId} className="card thai p-5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="han text-2xl font-bold">{e.hanzi}</span>
                <span className="text-sm text-muted">{e.pinyin}</span>
                <span className="text-sm">{e.quiz_th}</span>
                <span className="ml-auto">{p && <StatusBadge status={computeStatus(p, new Date())} />}</span>
              </div>
              <p className="mt-1 text-xs text-muted">
                ผิด {r.total} ครั้ง · ล่าสุด {formatThaiDate(r.lastAt)}
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {r.picks
                  .sort((a, b) => b.count - a.count)
                  .map((pk) => {
                    const s = index.byId.get(pk.id);
                    const exp = groups.find((g) => s && g.words.includes(s.hanzi))?.explanation_th;
                    return (
                      <li key={pk.id} className="rounded-md bg-surface-2 p-3">
                        <button className="flex w-full flex-wrap items-baseline gap-2 text-left" onClick={() => s && setCompare([e.hanzi, s.hanzi])}>
                          <span className="text-xs text-incorrect">เลือกผิดเป็น</span>
                          <span className="han font-bold">{s?.hanzi ?? '?'}</span>
                          <span className="text-xs">{s?.pinyin} — {s?.quiz_th}</span>
                          <span className="ml-auto text-xs text-muted">{pk.count}×</span>
                        </button>
                        {exp && s && (
                          <p className="mt-1 text-xs text-muted">
                            {e.hanzi}: {exp[e.hanzi]} / {s.hanzi}: {exp[s.hanzi]}
                          </p>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </article>
          );
        })}
      </div>
      <Modal open={!!compare} title="เปรียบเทียบ" onClose={() => setCompare(null)}>
        {compare && <CompareView words={compare} />}
      </Modal>
    </div>
  );
}
