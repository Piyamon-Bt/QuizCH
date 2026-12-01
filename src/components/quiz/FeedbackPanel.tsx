import { motion } from 'framer-motion';
import { ArrowRight, BookmarkPlus } from 'lucide-react';
import { useReadyStore } from '../../hooks/useAppStore';
import { readingOf, resolveHanzi } from '../../services/vocabularyService';
import { posLabelZh } from '../../utils/pos';
import type { Grade } from '../../services/quizService';
import type { Question } from '../../types/quiz';
import type { ConfusionGroup, VocabularyEntry } from '../../types/vocabulary';
import { SpeakButton } from '../common/SpeakButton';

interface Props {
  question: Question;
  entry: VocabularyEntry;
  grade: Grade;
  showAllGroups: boolean;
  onNext(): void;
}

export function FeedbackPanel({ question, entry, grade, showAllGroups, onNext }: Props) {
  const { index, state, addPersonalGroup } = useReadyStore();
  const reading = readingOf(entry, question.readingIndex);
  const example = pickExample(entry, reading.pinyin, question.readingIndex);
  const groups = index.groupsByHanzi.get(entry.hanzi) ?? [];
  const shared = grade.correct ? [] : groups.filter((g) => g.words.includes(grade.selected.hanzi));
  const shownGroups = showAllGroups ? groups.slice(0, 3) : shared;
  const selectedEntry = grade.correct ? null : resolveHanzi(index, grade.selected.hanzi);
  const alreadyPersonal = state.personalGroups.some((g) => g.words.includes(entry.hanzi) && g.words.includes(grade.selected.hanzi));

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card mt-3 p-4 sm:p-6"
      aria-live="polite"
    >
      <div className={`thai mb-3 text-sm font-semibold ${grade.correct ? 'text-correct' : 'text-incorrect'}`}>
        {grade.correct ? 'ถูกต้อง!' : 'ยังไม่ถูก — คำตอบที่ถูกคือ'}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="han text-4xl font-medium">{entry.hanzi}</span>
        {entry.traditional && <span className="han text-lg text-muted">({entry.traditional})</span>}
        <span className="text-lg text-muted">{reading.pinyin}</span>
        <SpeakButton text={entry.hanzi} />
      </div>
      <p className="thai mt-1 text-[15px]">{reading.meaning_th.join(' · ') || reading.quiz_th}</p>
      {posLabelZh(question.readingIndex >= 0 ? entry.readings[question.readingIndex]?.part_of_speech ?? entry.part_of_speech : !!entry.bands && entry.readings.length > 1 ? entry.readings[0].part_of_speech : entry.part_of_speech) && (
        <p className="han mt-1 text-xs text-muted">
          {posLabelZh(question.readingIndex >= 0 ? entry.readings[question.readingIndex]?.part_of_speech ?? entry.part_of_speech : !!entry.bands && entry.readings.length > 1 ? entry.readings[0].part_of_speech : entry.part_of_speech)}
        </p>
      )}
      {reading.meaning_en.length > 0 && <p className="mt-0.5 text-xs text-muted">{reading.meaning_en.join('; ')}</p>}

      {example && (
        <div className="mt-5 rounded-md bg-n-blue-bg p-3.5">
          <div className="flex items-start gap-2">
            <p className="han flex-1 text-lg leading-relaxed">{highlight(example.chinese, entry.hanzi)}</p>
            <SpeakButton text={example.chinese} label="ฟังประโยค" />
          </div>
          {example.pinyin && <p className="mt-1 text-sm text-muted">{example.pinyin}</p>}
          {example.thai && <p className="thai mt-1 text-sm">{example.thai}</p>}
        </div>
      )}

      {!grade.correct && selectedEntry && (
        <div className="mt-3 rounded-md bg-n-red-bg p-3.5">
          <div className="thai text-xs font-semibold text-incorrect">คุณเลือก</div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="han text-xl font-bold">{selectedEntry.hanzi}</span>
            <span className="text-sm text-muted">{grade.selected.pinyin}</span>
            <span className="thai text-sm">{grade.selected.meaning_th}</span>
          </div>
        </div>
      )}

      {shownGroups.map((g) => (
        <GroupExplanation key={g.id} group={g} />
      ))}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        {!grade.correct && selectedEntry && !alreadyPersonal ? (
          <button className="btn-ghost thai text-xs" onClick={() => addPersonalGroup([entry.hanzi, selectedEntry.hanzi], 'สับสนระหว่างทำแบบทดสอบ')}>
            <BookmarkPlus size={15} /> เพิ่มเป็นคู่ VS ส่วนตัว
          </button>
        ) : (
          <span />
        )}
        <button className="btn-primary thai" onClick={onNext} autoFocus>
          ข้อต่อไป <ArrowRight size={16} />
          <kbd className="hidden rounded bg-white/20 px-1.5 text-[10px] sm:inline">↵</kbd>
        </button>
      </div>
    </motion.section>
  );
}

function GroupExplanation({ group }: { group: ConfusionGroup }) {
  const exp = group.explanation_th ?? {};
  if (!Object.keys(exp).length) return null;
  return (
    <div className="mt-3 rounded-md bg-n-yellow-bg p-3.5">
      <div className="thai mb-2 flex items-center gap-1.5 text-xs font-semibold">
        💡 ความแตกต่าง {group.personal && <span className="tag bg-n-pink-bg text-n-pink">ส่วนตัว</span>}
      </div>
      <ul className="space-y-1.5">
        {group.words.map((w) => (
          <li key={w} className="thai text-sm">
            <span className="han mr-2 font-bold">{w}</span>
            {exp[w] ?? '—'}
          </li>
        ))}
      </ul>
      {group.example_contrast?.map((ex) => (
        <p key={ex.chinese} className="mt-2 text-sm">
          <span className="han">{ex.chinese}</span> <span className="thai text-muted">— {ex.thai}</span>
        </p>
      ))}
    </div>
  );
}

function pickExample(entry: VocabularyEntry, pinyin: string, readingIndex = -1) {
  const sid = entry.readings[readingIndex >= 0 ? readingIndex : 0]?.source_id;
  if (sid) {
    const bySense = entry.examples.find((e) => (e as { source_id?: string }).source_id === sid);
    if (bySense) return bySense;
  }
  if (entry.readings.length > 1) {
    const syl = pinyin.toLowerCase();
    const match = entry.examples.find((e) => e.pinyin?.toLowerCase().includes(syl));
    if (match) return match;
  }
  return entry.examples[0];
}

export function highlight(text: string, word: string) {
  const parts = text.split(word);
  return parts.flatMap((p, i) =>
    i === 0 ? [p] : [<mark key={i} className="rounded-sm bg-highlight px-0.5 text-inherit">{word}</mark>, p],
  );
}
