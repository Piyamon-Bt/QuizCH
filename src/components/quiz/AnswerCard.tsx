import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import type { AnswerOption } from '../../types/quiz';

export type CardState = 'idle' | 'correct' | 'wrong' | 'reveal' | 'dim';

const STYLE: Record<CardState, string> = {
  idle: 'border-line bg-surface hover:bg-surface-2',
  correct: 'border-correct bg-correct-bg',
  wrong: 'border-incorrect bg-incorrect-bg',
  reveal: 'border-correct bg-surface',
  dim: 'border-line bg-surface opacity-50',
};

interface Props {
  option: AnswerOption;
  index: number;
  state: CardState;
  disabled: boolean;
  onSelect(i: number): void;
}

/** Answer card: full Thai meaning first, pinyin smaller underneath. */
export function AnswerCard({ option, index, state, disabled, onSelect }: Props) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      disabled={disabled}
      aria-label={`ตัวเลือก ${index + 1}: ${option.meaning_th} (${option.pinyin})`}
      className={`relative flex w-full flex-col rounded-md border p-4 text-left transition-colors disabled:cursor-default ${STYLE[state]}`}
      animate={state === 'wrong' ? { x: [0, -6, 6, -4, 4, 0] } : state === 'correct' ? { scale: [1, 1.02, 1] } : {}}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="flex h-6 w-6 items-center justify-center rounded bg-secondary text-xs text-muted">{index + 1}</span>
        {(state === 'correct' || state === 'reveal') && <Check className="text-correct" size={20} />}
        {state === 'wrong' && <X className="text-incorrect" size={20} />}
      </div>
      <span className="thai text-[15px] leading-relaxed text-ink">{option.meaning_th}</span>
      <span className="my-2.5 block h-px w-full bg-line" />
      <span className="text-[13px] tracking-wide text-muted">{option.pinyin}</span>
    </motion.button>
  );
}
