import type { ReactNode } from 'react';

/** Notion-style page title (the page icon sits on the cover, rendered by Layout). */
export function PageTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-8">
      <h1 className="display thai text-[2rem] leading-tight sm:text-[2.75rem]">{children}</h1>
      {aside && <div className="thai mt-2 text-[15px] text-muted">{aside}</div>}
    </div>
  );
}

/** Notion page "properties" table: label column + value column. */
export function Properties({ rows }: { rows: Array<{ icon: string; label: string; value: ReactNode }> }) {
  return (
    <dl className="thai mb-8 grid grid-cols-[minmax(120px,160px)_1fr] gap-y-0.5 text-sm">
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <dt className="flex items-center gap-2 rounded-md px-1 py-1.5 text-muted">
            <span className="w-4 text-center">{r.icon}</span>
            {r.label}
          </dt>
          <dd className="rounded-md px-2 py-1.5">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SectionHeading({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 mt-10 flex items-center justify-between gap-3 border-b border-line pb-1.5">
      <h2 className="heading-chip thai bg-n-rose-bg">{children}</h2>
      {action}
    </div>
  );
}
