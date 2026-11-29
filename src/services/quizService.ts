import { LEARNING_CONFIG } from '../config';
import type { RecentQuestion } from '../types/progress';
import type { AnswerOption, Question } from '../types/quiz';
import type { VocabularyEntry } from '../types/vocabulary';
import { defaultRng, shuffle } from '../utils/random';
import { type DistractorContext, lastQuestionFor, optionFor, selectDistractors } from './distractorService';

/**
 * Choose which reading of a polyphonic headword is asked. Only one reading of the
 * headword is ever shown among the options, so the question has exactly one correct card
 * (the other reading is excluded from the distractor pool by isValidDistractor).
 */
export function chooseReading(entry: VocabularyEntry, rng = defaultRng): number {
  if (entry.readings.length < 2) return -1;
  return Math.floor(rng() * entry.readings.length);
}

export function buildQuestion(entry: VocabularyEntry, ctx: DistractorContext): Question {
  const rng = ctx.rng ?? defaultRng;
  const readingIndex = chooseReading(entry, rng);
  const correct = optionFor(entry, readingIndex, 'correct');
  const previous = lastQuestionFor(entry.id, ctx.state.recentQuestions);

  let options: AnswerOption[] = [];
  let correctIndex = 0;
  for (let attempt = 0; attempt < 4; attempt++) {
    const distractors = selectDistractors(entry, correct, ctx, 3);
    options = shuffle([correct, ...distractors], rng);
    correctIndex = options.findIndex((o) => o.reason === 'correct');
    const sameSet = previous && sameIds(previous.optionIds, options.map((o) => o.wordId));
    const samePosition = previous && previous.correctIndex === correctIndex && repeatedPosition(ctx.state.recentQuestions, correctIndex);
    if (!sameSet && !samePosition) break;
  }
  return { wordId: entry.id, hanzi: entry.hanzi, readingIndex, options, correctIndex };
}

function sameIds(a: string[], b: string[]): boolean {
  return a.length === b.length && [...a].sort().join() === [...b].sort().join();
}

/** true when the last two questions already had their answer in this slot */
function repeatedPosition(recent: RecentQuestion[], idx: number): boolean {
  const last = recent.slice(-2);
  return last.length === 2 && last.every((q) => q.correctIndex === idx);
}

export function recordQuestion(recent: RecentQuestion[], q: Question, now = new Date()): RecentQuestion[] {
  const next = [...recent, { wordId: q.wordId, optionIds: q.options.map((o) => o.wordId), correctIndex: q.correctIndex, at: now.toISOString() }];
  return next.slice(-LEARNING_CONFIG.recentQuestionMemory);
}

export interface Grade {
  correct: boolean;
  selected: AnswerOption;
  answer: AnswerOption;
}

export function gradeAnswer(q: Question, selectedIndex: number): Grade {
  const selected = q.options[selectedIndex];
  if (!selected) throw new Error(`invalid option index ${selectedIndex}`);
  return { correct: selectedIndex === q.correctIndex, selected, answer: q.options[q.correctIndex] };
}

/** Exactly one option may be correct: checks that no distractor duplicates the answer. */
export function countCorrectOptions(q: Question, entry: VocabularyEntry): number {
  return q.options.filter((o) => o.hanzi === entry.hanzi).length;
}
