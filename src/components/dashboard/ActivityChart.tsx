import type { DashboardStats } from '../../services/progressService';

type Day = DashboardStats['activity'][number];

const shortDate = (d: string) => `${Number(d.slice(8))}/${Number(d.slice(5, 7))}`;

/** Stacked bars: correct (primary) + wrong (muted), one per day. */
export function ActivityChart({ data }: { data: Day[] }) {
  const max = Math.max(1, ...data.map((d) => d.answered));
  return (
    <figure>
      <div className="flex h-36 items-end gap-1" role="img" aria-label="จำนวนข้อที่ตอบในแต่ละวัน">
        {data.map((d) => (
          <div key={d.date} className="group relative flex h-full flex-1 flex-col justify-end" title={`${d.date}: ตอบ ${d.answered} ถูก ${d.correct}`}>
            <div className="w-full rounded-t-sm bg-line" style={{ height: `${((d.answered - d.correct) / max) * 100}%` }} />
            <div className="w-full bg-primary" style={{ height: `${(d.correct / max) * 100}%`, borderRadius: d.answered === d.correct ? '2px 2px 0 0' : 0 }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1 text-[10px] text-muted">
        {data.map((d, i) => (
          <span key={d.date} className="flex-1 text-center">
            {i % 2 === data.length % 2 ? shortDate(d.date) : ''}
          </span>
        ))}
      </div>
      <figcaption className="thai mt-2 flex gap-4 text-xs text-muted">
        <span className="flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 rounded-full bg-primary" /> ตอบถูก</span>
        <span className="flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 rounded-full bg-line" /> ตอบผิด</span>
      </figcaption>
    </figure>
  );
}

/** Daily accuracy as a line; days without practice are gaps. */
export function AccuracyTrend({ data }: { data: Day[] }) {
  const W = 300;
  const H = 110;
  const pad = 6;
  const step = (W - pad * 2) / Math.max(1, data.length - 1);
  const pts = data.map((d, i) => (d.accuracy === null ? null : { x: pad + i * step, y: pad + (1 - d.accuracy) * (H - pad * 2), d }));
  const segments: string[] = [];
  let cur = '';
  for (const p of pts) {
    if (!p) {
      if (cur) segments.push(cur);
      cur = '';
      continue;
    }
    cur += `${cur ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }
  if (cur) segments.push(cur);
  const any = pts.some(Boolean);
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-36 w-full" role="img" aria-label="แนวโน้มความแม่นยำรายวัน">
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line x1={pad} x2={W - pad} y1={pad + (1 - t) * (H - pad * 2)} y2={pad + (1 - t) * (H - pad * 2)} stroke="var(--color-line)" strokeDasharray="3 3" />
            <text x={W - pad} y={pad + (1 - t) * (H - pad * 2) - 2} textAnchor="end" fontSize="8" fill="var(--color-muted)">
              {t * 100}%
            </text>
          </g>
        ))}
        {segments.map((d) => (
          <path key={d} d={d} fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {pts.map((p) => p && <circle key={p.d.date} cx={p.x} cy={p.y} r="2.5" fill="var(--color-primary)"><title>{`${p.d.date}: ${Math.round((p.d.accuracy ?? 0) * 100)}%`}</title></circle>)}
      </svg>
      {!any && <figcaption className="thai text-center text-xs text-muted">ยังไม่มีข้อมูลในช่วงนี้</figcaption>}
    </figure>
  );
}
