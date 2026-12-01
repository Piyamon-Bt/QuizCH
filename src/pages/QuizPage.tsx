import { CheckCircle2, ChevronLeft, Info } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { ProgressBar } from '../components/common/ProgressBar';
import { AnswerCard, type CardState } from '../components/quiz/AnswerCard';
import { ComboBadge, MilestoneToast } from '../components/quiz/ComboBadge';
import { FeedbackPanel } from '../components/quiz/FeedbackPanel';
import { PosFilter } from '../components/quiz/PosFilter';
import { normalizePosList, POS_LABEL, type PosCode } from '../utils/pos';
import { DATASETS } from '../datasets';
import { useReadyStore } from '../hooks/useAppStore';
import { useKeyboard } from '../hooks/useKeyboard';
import { buildQuestion, gradeAnswer, type Grade } from '../services/quizService';
import { afterAnswer, createSession, pickNextWord, type SessionState } from '../services/reviewService';
import type { Question } from '../types/quiz';

export function QuizPage() {
  const store = useReadyStore();
  const { index, state } = store;
  // The only practice mode: go through every word until each is answered correctly once,
  // then keep practising (due / wrong / confusable words weighted higher).
  // Confusable words appear as answer choices and their differences are explained after answering.
  const [posFilter, setPosFilter] = useState<PosCode[]>([]);
  const [bandFilter, setBandFilter] = useState<number[]>([]);
  const datasetBands = DATASETS[store.activeDataset].bands;
  const [session, setSession] = useState<SessionState>(() => createSession('all'));
  const posOf = useCallback((id: string) => {
    const e = index.byId.get(id);
    return e ? normalizePosList([...e.part_of_speech, ...e.readings.flatMap((r) => r.part_of_speech ?? [])]) : [];
  }, [index]);
  const posCounts = useMemo(() => {
    const c: Partial<Record<PosCode, number>> = {};
    for (const w of index.words) for (const p of posOf(w.id)) c[p] = (c[p] ?? 0) + 1;
    return c;
  }, [index, posOf]);
  const matchIds = useCallback(
    (pos: PosCode[], bands: number[]) =>
      pos.length || bands.length
        ? index.words
            .filter((w) => (!pos.length || posOf(w.id).some((p) => pos.includes(p))) && (!bands.length || (w.bands ?? []).some((b) => bands.includes(b))))
            .map((w) => w.id)
        : null,
    [index, posOf],
  );
  const pool = useMemo(() => matchIds(posFilter, bandFilter), [matchIds, posFilter, bandFilter]);
  const [question, setQuestion] = useState<Question | null>(null);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [milestone, setMilestone] = useState<number | null>(null);
  const [empty, setEmpty] = useState(false);
  const lockRef = useRef(false);
  const autoTimer = useRef<number>();
  const storeRef = useRef(store);
  storeRef.current = store;

  const nextQuestion = useCallback((s: SessionState) => {
    window.clearTimeout(autoTimer.current);
    const st = storeRef.current;
    const id = pickNextWord(s, st.state, st.index);
    const entry = id ? st.index.byId.get(id) : undefined;
    if (!entry) {
      setQuestion(null);
      setEmpty(true);
      return;
    }
    const q = buildQuestion(entry, { index: st.index, state: st.state });
    st.rememberQuestion(q);
    setQuestion(q);
    setGrade(null);
    lockRef.current = false;
  }, []);

  useEffect(() => {
    nextQuestion(session);
    return () => window.clearTimeout(autoTimer.current);
    // start once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const restart = useCallback(
    (pos: PosCode[], bands: number[]) => {
      setPosFilter(pos);
      setBandFilter(bands);
      const s = createSession('all', { pool: matchIds(pos, bands) ?? undefined });
      setSession(s);
      setEmpty(false);
      nextQuestion(s);
    },
    [matchIds, nextQuestion],
  );
  const changePos = useCallback((v: PosCode[]) => restart(v, bandFilter), [restart, bandFilter]);
  const toggleBand = (b: number) => restart(posFilter, bandFilter.includes(b) ? bandFilter.filter((x) => x !== b) : [...bandFilter, b]);

  const select = useCallback(
    (i: number) => {
      if (!question || lockRef.current || !question.options[i]) return; // one submission per question
      lockRef.current = true;
      const g = gradeAnswer(question, i);
      const outcome = storeRef.current.answer(question, i);
      const nextSession = afterAnswer(session, question.wordId, g.correct);
      setSession(nextSession);
      setGrade(g);
      if (outcome.milestone) {
        setMilestone(outcome.milestone);
        window.setTimeout(() => setMilestone(null), 2200);
      }
      const prefs = storeRef.current.state.preferences;
      if (g.correct && prefs.autoAdvance) {
        autoTimer.current = window.setTimeout(() => nextQuestion(nextSession), prefs.autoAdvanceDelayMs);
      }
    },
    [question, session, nextQuestion],
  );

  const goNext = useCallback(() => grade && nextQuestion(session), [grade, session, nextQuestion]);

  useKeyboard(
    (e) => {
      if (!grade && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        select(Number(e.key) - 1);
      } else if (grade && e.key === 'Enter') {
        e.preventDefault();
        goNext();
      }
    },
    [grade, select, goNext],
  );

  const entry = question ? index.byId.get(question.wordId) : undefined;
  const total = index.words.length;
  const covered = useMemo(() => index.words.filter((w) => (state.progress[w.id]?.correctCount ?? 0) > 0).length, [index, state.progress]);

  return (
    <div className="mx-auto max-w-3xl">
      <MilestoneToast value={milestone} />
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link to="/" className="thai flex items-center gap-1 text-sm text-muted hover:text-ink">
          <ChevronLeft size={16} /> ฝึกครบทุกคำ
        </Link>
        <ComboBadge current={state.combo.current} best={state.combo.best} />
      </div>
      <div className="mb-3 space-y-2">
        {datasetBands.length > 0 && (
          <div className="thai flex flex-wrap items-center gap-1.5" role="group" aria-label="ฝึกตาม Band">
            <span className="mr-1 text-xs text-muted">Band:</span>
            <button
              className={`rounded px-2 py-0.5 text-xs ${bandFilter.length === 0 ? 'bg-primary text-on-primary' : 'bg-secondary text-ink hover:bg-n-gray-bg'}`}
              aria-pressed={bandFilter.length === 0}
              onClick={() => restart(posFilter, [])}
            >
              ทั้งหมด
            </button>
            {datasetBands.map((b) => (
              <button
                key={b}
                className={`rounded px-2 py-0.5 text-xs ${bandFilter.includes(b) ? 'bg-primary text-on-primary' : 'bg-secondary text-ink hover:bg-n-gray-bg'}`}
                aria-pressed={bandFilter.includes(b)}
                onClick={() => toggleBand(b)}
              >
                Band {b}
                <span className="ml-1 opacity-60">{index.words.filter((w) => w.bands?.includes(b)).length.toLocaleString()}</span>
              </button>
            ))}
          </div>
        )}
        <PosFilter value={posFilter} counts={posCounts} onChange={changePos} />
      </div>
      {pool && (
        <p className="thai mb-2 text-xs text-muted">
          กำลังฝึกเฉพาะ {[...bandFilter.map((b) => `Band ${b}`), ...posFilter.map((p) => POS_LABEL[p].zh)].join(' · ')} ({pool.length.toLocaleString()} คำ · ตอบถูกแล้ว{' '}
          {pool.filter((id) => (state.progress[id]?.correctCount ?? 0) > 0).length.toLocaleString()})
        </p>
      )}
      <section className="card thai p-4 sm:p-5" aria-label="ความคืบหน้า">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <div><span className="heading-chip bg-n-green-bg text-n-green">✅ ตอบถูกแล้ว</span></div>
            <div className="display mt-1 flex items-baseline gap-2 tabular-nums">
              <span className="text-5xl sm:text-6xl">{covered.toLocaleString()}</span>
              <span className="text-xl text-muted sm:text-2xl">/ {total.toLocaleString()} คำ</span>
            </div>
          </div>
          <div className="display text-2xl tabular-nums sm:text-3xl">{((covered / Math.max(total, 1)) * 100).toFixed(1)}%</div>
        </div>
        <div className="mt-4">
          <ProgressBar value={covered} max={total} tone={covered >= total ? 'correct' : 'primary'} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-md bg-n-rose-bg px-3 py-2.5">
            <div className="text-xs text-n-rose">เหลืออีก</div>
            <div className="display text-2xl tabular-nums">
              {(total - covered).toLocaleString()} <span className="thai text-sm text-muted">คำ</span>
            </div>
          </div>
          <div className="rounded-md bg-n-blue-bg px-3 py-2.5">
            <div className="text-xs text-n-blue">รอบนี้ตอบไป</div>
            <div className="display text-2xl tabular-nums">
              {session.questionNumber} <span className="thai text-sm text-muted">ข้อ</span>
            </div>
          </div>
        </div>
        {covered >= total && (
          <p className="mt-3 text-sm text-correct">ตอบถูกครบทุกคำแล้ว — ฝึกต่อได้เลย ระบบจะเน้นคำที่ถึงรอบทบทวน คำที่ผิด และคำที่สับสนง่าย</p>
        )}
      </section>

      {empty || !question || !entry ? (
        <div className="mt-6">
          <EmptyState icon={<CheckCircle2 size={36} />} title="ยังไม่มีคำศัพท์ให้ฝึก">
            <div className="mt-4">
              <Link className="btn-primary" to="/">
                กลับหน้าภาพรวม
              </Link>
            </div>
          </EmptyState>
        </div>
      ) : (
        <>
          <section className="card mt-4 flex flex-col items-center px-4 py-10 sm:py-14" aria-label="คำถาม">
            <div className="han text-6xl font-medium tracking-wider sm:text-8xl" lang="zh-CN">
              {entry.hanzi}
            </div>
            <p className="thai mt-4 text-sm text-muted">เลือกเสียงอ่านและความหมายที่ถูกต้อง</p>
            {question.readingIndex >= 0 && (
              <p className="thai mt-2 flex items-center gap-1 text-xs text-muted">
                <Info size={13} /> คำนี้มีหลายเสียงอ่าน — มีเพียงเสียงอ่านเดียวอยู่ในตัวเลือก
              </p>
            )}
          </section>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2" role="group" aria-label="ตัวเลือกคำตอบ">
            {question.options.map((o, i) => (
              <AnswerCard key={`${question.wordId}-${o.wordId}`} option={o} index={i} state={cardState(i, question, grade)} disabled={!!grade} onSelect={select} />
            ))}
          </div>
          {!grade && <p className="thai mt-3 hidden text-center text-xs text-muted sm:block">กด 1–4 เพื่อเลือกคำตอบ</p>}
          {grade && <FeedbackPanel question={question} entry={entry} grade={grade} showAllGroups onNext={goNext} />}
        </>
      )}
    </div>
  );
}

function cardState(i: number, q: Question, g: Grade | null): CardState {
  if (!g) return 'idle';
  const selectedIndex = q.options.indexOf(g.selected);
  if (i === q.correctIndex) return selectedIndex === i ? 'correct' : 'reveal';
  if (i === selectedIndex) return 'wrong';
  return 'dim';
}
