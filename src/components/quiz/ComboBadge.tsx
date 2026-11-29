import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Trophy } from 'lucide-react';

export function ComboBadge({ current, best }: { current: number; best: number }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="flex items-center gap-1.5 rounded bg-n-yellow-bg px-2 py-0.5 text-sm text-n-yellow" aria-label={`คอมโบ ${current}`}>
        <Flame size={16} />
        <AnimatePresence mode="popLayout">
          <motion.span key={current} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }} className="tabular-nums">
            {current}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-1.5 rounded bg-n-gray-bg px-2 py-0.5 text-sm text-n-gray" aria-label={`คอมโบสูงสุด ${best}`}>
        <Trophy size={15} />
        <span className="tabular-nums">{best}</span>
      </div>
    </div>
  );
}

export function MilestoneToast({ value }: { value: number | null }) {
  return (
    <AnimatePresence>
      {value && (
        <motion.div
          key={value}
          className="thai pointer-events-none fixed left-1/2 top-20 z-40 -translate-x-1/2 rounded-md border border-line bg-surface px-4 py-2 text-sm font-medium shadow-lg"
          initial={{ y: -20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0 }}
          role="status"
        >
          🔥 ถูกติดกัน {value} ข้อ!
        </motion.div>
      )}
    </AnimatePresence>
  );
}
