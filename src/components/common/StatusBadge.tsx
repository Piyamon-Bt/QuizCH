import type { LearningStatus } from '../../types/progress';

export const STATUS_LABEL: Record<LearningStatus, string> = {
  new: 'ใหม่',
  learning: 'กำลังเรียน',
  reviewing: 'ทบทวน',
  mastered: 'จำได้แล้ว',
};

/** Notion select-tag colours. */
const TAG: Record<LearningStatus, string> = {
  new: 'bg-n-gray-bg text-n-gray',
  learning: 'bg-n-orange-bg text-n-orange',
  reviewing: 'bg-n-blue-bg text-n-blue',
  mastered: 'bg-n-green-bg text-n-green',
};

export function StatusBadge({ status }: { status: LearningStatus }) {
  return <span className={`thai tag ${TAG[status]}`}>{STATUS_LABEL[status]}</span>;
}
