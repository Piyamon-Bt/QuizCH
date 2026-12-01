import { createContext, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useContext } from 'react';
import { DATASETS, type DatasetId, isDatasetId } from '../datasets';
import { applyAnswer, setFlag, type AnswerOutcome } from '../services/progressService';
import { recordQuestion } from '../services/quizService';
import { emptyDatasetProgress, loadState, mergePersisted, saveState, viewOf, withView } from '../services/storageService';
import { buildIndex, type Dataset, groupKey, loadDataset, mergePersonalImport, type VocabularyIndex } from '../services/vocabularyService';
import type { AppState, PersistedState, Preferences } from '../types/progress';
import type { Question } from '../types/quiz';
import type { ConfusionGroup, PersonalVocabularyFile } from '../types/vocabulary';

interface Store {
  /** active dataset id and its loaded data */
  activeDataset: DatasetId;
  setActiveDataset(id: DatasetId): void;
  dataset: Dataset | null;
  index: VocabularyIndex | null;
  loadError: string | null;
  /** per-dataset view of learning state (progress/combo/daily are for the active dataset only) */
  state: AppState;
  persisted: PersistedState;
  storageWarning: string | null;
  dismissStorageWarning(): void;
  answer(q: Question, selectedIndex: number): AnswerOutcome;
  rememberQuestion(q: Question): void;
  toggleBookmark(wordId: string): void;
  toggleMarkForReview(wordId: string): void;
  addPersonalGroup(words: string[], reason?: string): void;
  removePersonalGroup(id: string): void;
  importPersonal(file: PersonalVocabularyFile): void;
  importProgress(incoming: PersistedState, mode: 'replace' | 'merge'): void;
  /** resets learning progress of the active dataset only */
  resetProgress(): void;
  setPreferences(p: Partial<Preferences>): void;
}

const Ctx = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const initial = useRef(loadState());
  const [persisted, setPersisted] = useState<PersistedState>(initial.current.state);
  const [datasets, setDatasets] = useState<Partial<Record<DatasetId, Dataset>>>({});
  const [loadError, setLoadError] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(
    initial.current.recoveredFromCorruption
      ? 'ข้อมูลความคืบหน้าในเบราว์เซอร์เสียหายและถูกรีเซ็ต (สำเนาข้อมูลเดิมถูกเก็บไว้ใน LocalStorage)'
      : null,
  );
  const activeDataset: DatasetId = isDatasetId(persisted.activeDataset) ? persisted.activeDataset : 'hsk5';
  // Latest state for callbacks fired in quick succession.
  const ref = useRef(persisted);
  ref.current = persisted;

  // Persist the v1 → v2 migration immediately (the original v1 copy is kept by loadState).
  useEffect(() => {
    if (initial.current.migratedFromV1) saveState(initial.current.state);
  }, []);

  useEffect(() => {
    if (datasets[activeDataset]) return;
    setLoadError(null);
    loadDataset(activeDataset).then(
      (d) => setDatasets((m) => ({ ...m, [activeDataset]: d })),
      (e: Error) => setLoadError(e.message),
    );
  }, [activeDataset, datasets]);

  const commit = useCallback((next: PersistedState) => {
    ref.current = next;
    setPersisted(next);
    if (!saveState(next)) setStorageWarning('บันทึกข้อมูลลง LocalStorage ไม่สำเร็จ (พื้นที่เต็มหรือถูกปิดใช้งาน) – กรุณาส่งออกข้อมูลสำรอง');
  }, []);

  /** apply a change to the active dataset's view */
  const commitView = useCallback(
    (fn: (v: AppState) => AppState) => {
      const cur = ref.current;
      const ds = cur.activeDataset;
      commit(withView(cur, ds, fn(viewOf(cur, ds))));
    },
    [commit],
  );

  const state = useMemo(() => viewOf(persisted, activeDataset), [persisted, activeDataset]);
  const dataset = datasets[activeDataset] ?? null;
  const index = useMemo(
    () => (dataset ? buildIndex(dataset, { importedVocabulary: persisted.importedVocabulary, personalGroups: persisted.personalGroups }) : null),
    [dataset, persisted.importedVocabulary, persisted.personalGroups],
  );

  const store: Store = useMemo(
    () => ({
      activeDataset,
      setActiveDataset(id) {
        if (!DATASETS[id] || id === ref.current.activeDataset) return;
        commit({ ...ref.current, activeDataset: id });
      },
      dataset,
      index,
      loadError,
      state,
      persisted,
      storageWarning,
      dismissStorageWarning: () => setStorageWarning(null),
      answer(q, selectedIndex) {
        const correct = selectedIndex === q.correctIndex;
        let outcome!: AnswerOutcome;
        commitView((v) => {
          outcome = applyAnswer(v, { wordId: q.wordId, selectedId: q.options[selectedIndex].wordId, correct });
          return outcome.state;
        });
        return outcome;
      },
      rememberQuestion(q) {
        commitView((v) => ({ ...v, recentQuestions: recordQuestion(v.recentQuestions, q) }));
      },
      toggleBookmark(id) {
        commitView((v) => setFlag(v, id, 'bookmarked', !v.progress[id]?.bookmarked));
      },
      toggleMarkForReview(id) {
        commitView((v) => setFlag(v, id, 'markedForReview', !v.progress[id]?.markedForReview));
      },
      addPersonalGroup(words, reason) {
        const unique = [...new Set(words)];
        if (unique.length < 2) return;
        const s = ref.current;
        if (s.personalGroups.some((g) => groupKey(g) === groupKey({ words: unique }))) return;
        const group: ConfusionGroup = {
          id: `personal-${Date.now().toString(36)}`,
          type: 'personal',
          words: unique,
          priority: 10,
          reason: reason ?? 'เพิ่มจากคลังคำศัพท์',
          source: 'app',
          explanation_th: {},
        };
        commit({ ...s, personalGroups: [...s.personalGroups, group] });
      },
      removePersonalGroup(id) {
        const s = ref.current;
        commit({ ...s, personalGroups: s.personalGroups.filter((g) => g.id !== id) });
      },
      importPersonal(file) {
        if (!index) return;
        commit({ ...ref.current, ...mergePersonalImport(ref.current, file, index) });
      },
      importProgress(incoming, mode) {
        commit(mode === 'replace' ? incoming : mergePersisted(ref.current, incoming));
      },
      resetProgress() {
        const s = ref.current;
        commit({ ...s, datasets: { ...s.datasets, [s.activeDataset]: emptyDatasetProgress() } });
      },
      setPreferences(p) {
        commit({ ...ref.current, preferences: { ...ref.current.preferences, ...p } });
      },
    }),
    [activeDataset, dataset, index, loadError, state, persisted, storageWarning, commit, commitView],
  );

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useAppStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useAppStore must be used inside AppStoreProvider');
  return s;
}

/** Narrowed hook for pages that need the dataset loaded. */
export function useReadyStore(): Store & { index: VocabularyIndex; dataset: Dataset } {
  const s = useAppStore();
  if (!s.index || !s.dataset) throw new Error('dataset not loaded');
  return s as Store & { index: VocabularyIndex; dataset: Dataset };
}
