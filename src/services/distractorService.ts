import type { AppState, RecentQuestion } from '../types/progress';
import type { AnswerOption, DistractorReason } from '../types/quiz';
import type { VocabularyEntry } from '../types/vocabulary';
import { pinyinBaseKey, pinyinSimilarity, pinyinToneKey } from '../utils/pinyin';
import { defaultRng, type Rng, weightedSample } from '../utils/random';
import { normalizePosList } from '../utils/pos';
import { normalizeThai, sharedCharCount, thaiSimilarity } from '../utils/text';
import { readingOf, resolveHanzi, type VocabularyIndex } from './vocabularyService';

/**
 * Base weights per priority tier (spec §6): personal VS > wrong history > predefined
 * groups > similar meaning > similar characters > similar pinyin > same POS/category > random.
 * Weighted sampling (rather than strict top-N) keeps distractor sets varied between
 * appearances while still strongly favouring confusable words.
 */
export const TIER_WEIGHT: Record<DistractorReason, number> = {
  personal: 120,
  'wrong-history': 80,
  'confusion-group': 45,
  'similar-meaning': 22,
  'similar-character': 16,
  'similar-pinyin': 12,
  'same-category': 5,
  random: 1,
};

export interface DistractorContext {
  index: VocabularyIndex;
  state: Pick<AppState, 'progress' | 'recentQuestions'>;
  rng?: Rng;
}

interface Candidate {
  entry: VocabularyEntry;
  weight: number;
  reason: DistractorReason;
}

export function optionFor(entry: VocabularyEntry, readingIndex = -1, reason: AnswerOption['reason'] = 'random'): AnswerOption {
  const r = readingOf(entry, readingIndex);
  const meanings = uniqueMeanings(r.meaning_th.length ? r.meaning_th : [r.quiz_th]);
  return { wordId: entry.id, hanzi: entry.hanzi, pinyin: r.pinyin, meaning_th: meanings.join(' · '), meanings, reason };
}

function uniqueMeanings(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of list.map((x) => x.trim()).filter(Boolean)) {
    const k = normalizeThai(m);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(m);
  }
  return out;
}

/** Normalised meaning items that are long enough to be meaningful when compared. */
function meaningKeys(items: string[]): Set<string> {
  return new Set(items.map(normalizeThai).filter((k) => k.length >= 2));
}

/**
 * A distractor is invalid if it duplicates another card in any way, or if it could
 * also be judged correct:
 *  - same headword (incl. another reading of a polyphone) or a variant spelling
 *  - identical pinyin AND identical meaning text as another card
 *  - shares any single Thai meaning with another card (no repeated meanings on screen)
 *  - its meanings are near-identical to another card's meanings
 *  - shares a meaning with any reading of the target word
 */
export function isValidDistractor(target: VocabularyEntry, correct: AnswerOption, cand: AnswerOption, chosen: AnswerOption[]): boolean {
  if (cand.hanzi === target.hanzi) return false;
  if (target.variants?.includes(cand.hanzi)) return false;
  if (!cand.pinyin || !cand.meanings.length) return false;
  const candKeys = meaningKeys(cand.meanings);
  for (const o of [correct, ...chosen]) {
    if (o.hanzi === cand.hanzi) return false;
    if (pinyinToneKey(o.pinyin) === pinyinToneKey(cand.pinyin) && normalizeThai(o.meaning_th) === normalizeThai(cand.meaning_th)) return false;
    for (const k of meaningKeys(o.meanings)) if (candKeys.has(k)) return false;
    if (thaiSimilarity(o.meaning_th, cand.meaning_th) >= 0.8) return false;
  }
  const targetKeys = meaningKeys([...target.meaning_th, ...target.readings.flatMap((r) => r.meaning_th), target.quiz_th]);
  for (const k of candKeys) if (targetKeys.has(k)) return false;
  return true;
}

export function collectCandidates(target: VocabularyEntry, ctx: DistractorContext): Map<string, Candidate> {
  const { index, state } = ctx;
  const out = new Map<string, Candidate>();
  const bump = (entry: VocabularyEntry | undefined, weight: number, reason: DistractorReason) => {
    if (!entry || entry.hanzi === target.hanzi) return;
    const cur = out.get(entry.hanzi);
    if (!cur) out.set(entry.hanzi, { entry, weight, reason });
    else {
      cur.weight += weight * 0.5; // multiple signals reinforce each other
      if (TIER_WEIGHT[reason] > TIER_WEIGHT[cur.reason]) cur.reason = reason;
    }
  };

  // 1–3: confusion groups (personal first, then predefined)
  for (const g of index.groupsByHanzi.get(target.hanzi) ?? []) {
    for (const w of g.words) {
      if (w === target.hanzi) continue;
      const reason: DistractorReason = g.personal ? 'personal' : 'confusion-group';
      bump(resolveHanzi(index, w), TIER_WEIGHT[reason] + g.priority * 3, reason);
    }
  }
  // 2: words the learner actually picked wrongly for this target (and the reverse direction)
  const p = state.progress[target.id];
  for (const [id, count] of Object.entries(p?.confusedWith ?? {})) {
    bump(index.byId.get(id), TIER_WEIGHT['wrong-history'] + count * 25, 'wrong-history');
  }
  for (const other of Object.values(state.progress)) {
    const c = other.confusedWith[target.id];
    if (c) bump(index.byId.get(other.wordId), TIER_WEIGHT['wrong-history'] * 0.6 + c * 15, 'wrong-history');
  }

  // 4–6: similarity scan across the dataset
  const tr = readingOf(target);
  const targetPos = normalizePosList(target.part_of_speech);
  for (const e of index.words) {
    if (e.hanzi === target.hanzi) continue;
    const meaningSim = Math.max(thaiSimilarity(e.quiz_th, tr.quiz_th), enOverlap(e.meaning_en, tr.meaning_en));
    if (meaningSim >= 0.35) bump(e, TIER_WEIGHT['similar-meaning'] * meaningSim * 2, 'similar-meaning');
    const shared = sharedCharCount(e.hanzi, target.hanzi);
    if (shared > 0 && e.hanzi.length > 1 === target.hanzi.length > 1) bump(e, TIER_WEIGHT['similar-character'] * shared, 'similar-character');
    const ps = pinyinSimilarity(e.pinyin, tr.pinyin);
    if (ps >= 0.6 || pinyinBaseKey(e.pinyin) === pinyinBaseKey(tr.pinyin)) bump(e, TIER_WEIGHT['similar-pinyin'] * ps, 'similar-pinyin');
    const samePos = normalizePosList(e.part_of_speech).some((x) => targetPos.includes(x));
    if (samePos && e.category && e.category === target.category) bump(e, TIER_WEIGHT['same-category'], 'same-category');
    else if (samePos) bump(e, TIER_WEIGHT['same-category'] * 0.4, 'same-category');
  }
  return out;
}

function enOverlap(a: string[], b: string[]): number {
  const words = (xs: string[]) =>
    new Set(xs.join(' ').toLowerCase().replace(/\(.*?\)/g, '').split(/[^a-z]+/).filter((w) => w.length > 3 && !STOP.has(w)));
  const x = words(a.slice(0, 3));
  const y = words(b.slice(0, 3));
  if (!x.size || !y.size) return 0;
  let n = 0;
  x.forEach((w) => y.has(w) && n++);
  return n / Math.min(x.size, y.size);
}
const STOP = new Set(['something', 'someone', 'with', 'from', 'that', 'this', 'have', 'into', 'about', 'used', 'word', 'measure', 'make']);

/**
 * Pick `n` distractors. Words from the previous appearance of this target are down-weighted
 * so consecutive appearances rarely repeat the same set.
 */
export function selectDistractors(target: VocabularyEntry, correct: AnswerOption, ctx: DistractorContext, n = 3): AnswerOption[] {
  const rng = ctx.rng ?? defaultRng;
  const previous = lastQuestionFor(target.id, ctx.state.recentQuestions);
  const prevIds = new Set(previous?.optionIds ?? []);
  const candidates = [...collectCandidates(target, ctx).values()].map((c) => ({
    item: c,
    weight: prevIds.has(c.entry.id) ? c.weight * 0.25 : c.weight,
  }));

  const chosen: AnswerOption[] = [];
  // Respect the priority tiers: strong signals first, then similarity, then same POS/category.
  // Weighted sampling *within* a tier keeps consecutive appearances varied.
  const tierOfReason = (r: DistractorReason) =>
    r === 'personal' || r === 'wrong-history' || r === 'confusion-group' ? 0 : r === 'same-category' || r === 'random' ? 2 : 1;
  const ordered = [0, 1, 2].flatMap((t) => {
    const inTier = candidates.filter((c) => tierOfReason(c.item.reason) === t);
    return weightedSample(inTier, Math.min(inTier.length, n * 8), rng);
  });
  for (const c of ordered) {
    if (chosen.length >= n) break;
    const opt = optionFor(c.entry, -1, c.reason);
    if (isValidDistractor(target, correct, opt, chosen)) chosen.push(opt);
  }
  // Random fallback from the whole dataset.
  let guard = 0;
  while (chosen.length < n && guard++ < 500) {
    const e = ctx.index.words[Math.floor(rng() * ctx.index.words.length)];
    const opt = optionFor(e, -1, 'random');
    if (isValidDistractor(target, correct, opt, chosen)) chosen.push(opt);
  }
  return chosen;
}

export function lastQuestionFor(wordId: string, recent: RecentQuestion[]): RecentQuestion | undefined {
  for (let i = recent.length - 1; i >= 0; i--) if (recent[i].wordId === wordId) return recent[i];
  return undefined;
}
