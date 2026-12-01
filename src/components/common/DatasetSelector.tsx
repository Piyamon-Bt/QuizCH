import { DATASET_ORDER, DATASETS } from '../../datasets';
import { useAppStore } from '../../hooks/useAppStore';

/** Switch between independent vocabulary datasets (each keeps its own progress). */
export function DatasetSelector({ compact = false }: { compact?: boolean }) {
  const { activeDataset, setActiveDataset } = useAppStore();
  return (
    <div className={`thai ${compact ? '' : 'w-full'}`}>
      {!compact && <div className="mb-1 px-1 text-[11px] font-medium uppercase tracking-wide text-muted">ชุดคำศัพท์</div>}
      <div role="radiogroup" aria-label="เลือกชุดคำศัพท์" className={`flex gap-0.5 rounded-md bg-secondary p-0.5 ${compact ? 'flex-wrap' : 'flex-col'}`}>
        {DATASET_ORDER.map((id) => {
          const d = DATASETS[id];
          const active = id === activeDataset;
          return (
            <button
              key={id}
              role="radio"
              aria-checked={active}
              title={`${d.label} — ${d.description}`}
              onClick={() => setActiveDataset(id)}
              className={`whitespace-nowrap rounded px-2.5 py-1 text-xs transition-colors ${compact ? 'flex-1' : 'text-left'} ${active ? 'bg-surface font-semibold text-ink shadow-sm' : 'text-muted hover:text-ink'}`}
            >
              {d.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
