import type { ReactNode } from 'react';

/** Notion gallery-style card. */
export function StatTile({ label, value, hint, icon }: { label: string; value: ReactNode; hint?: string; icon?: string }) {
  return (
    <div className="card thai flex flex-col p-4 transition-colors hover:bg-surface-2">
      <div className="flex items-center gap-1.5 text-sm text-muted">
        {icon && <span>{icon}</span>}
        {label}
      </div>
      <div className="display mt-2 text-2xl tabular-nums">{value}</div>
      {hint && <div className="mt-1 text-xs text-muted">{hint}</div>}
    </div>
  );
}
