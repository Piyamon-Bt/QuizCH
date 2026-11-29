interface Props {
  value: number;
  max: number;
  label?: string;
  tone?: 'primary' | 'accent' | 'correct';
  size?: 'sm' | 'md';
}

const TONE = { primary: 'bg-primary', accent: 'bg-accent', correct: 'bg-correct' };

export function ProgressBar({ value, max, label, tone = 'primary', size = 'md' }: Props) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div className="w-full">
      {label && (
        <div className="thai mb-1.5 flex justify-between gap-3 text-xs text-muted">
          <span>{label}</span>
          <span className="tabular-nums">
            {value.toLocaleString()} / {max.toLocaleString()} · {pct.toFixed(1)}%
          </span>
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-secondary ${size === 'sm' ? 'h-1' : 'h-1.5'}`}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <div className={`h-full rounded-full ${TONE[tone]} transition-[width] duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
