import type { LearningStatus } from '../../types/progress';
import { STATUS_LABEL } from '../common/StatusBadge';

const COLOR: Record<LearningStatus, string> = {
  new: 'bg-secondary',
  learning: 'bg-accent',
  reviewing: 'bg-primary',
  mastered: 'bg-correct',
};

export function StatusDistribution({ dist }: { dist: Record<LearningStatus, number> }) {
  const total = Object.values(dist).reduce((a, b) => a + b, 0) || 1;
  const order: LearningStatus[] = ['mastered', 'reviewing', 'learning', 'new'];
  return (
    <div>
      <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full" role="img" aria-label="สัดส่วนสถานะการเรียน">
        {order.map((s) => (
          <div key={s} className={COLOR[s]} style={{ width: `${(dist[s] / total) * 100}%` }} title={`${STATUS_LABEL[s]} ${dist[s]}`} />
        ))}
      </div>
      <ul className="thai mt-3 grid grid-cols-2 gap-2 text-sm">
        {order.map((s) => (
          <li key={s} className="flex items-center gap-2">
            <i className={`inline-block h-3 w-3 rounded-full ${COLOR[s]}`} />
            <span className="text-muted">{STATUS_LABEL[s]}</span>
            <span className="ml-auto font-semibold tabular-nums">{dist[s].toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
