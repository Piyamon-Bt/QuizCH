import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { applyAnswer, setFlag, type AnswerOutcome } from '../services/progressService';
import { recordQuestion } from '../services/quizService';
import { createInitialState, loadState, mergeStates, saveState } from '../services/storageService';
import {
  buildIndex,
  type Dataset,
  groupKey,
  loadDataset,
  mergePersonalImport,
  type VocabularyIndex,
} from '../services/vocabularyService';
import type { AppState, Preferences } from '../types/progress';
import type { Question } from '../types/quiz';
import type { ConfusionGroup, PersonalVocabularyFile } from '../types/vocabulary';

interface Store {
  dataset: Dataset | null;
  index: VocabularyIndex | null;
  loadError: string | null;
  state: AppState;
  storageWarning: string | null;
  dismissStorageWarning(): void;
  answer(q: Question, selectedIndex: number): AnswerOutcome;
  rememberQuestion(q: Question): void;
  toggleBookmark(wordId: string): void;
  toggleMarkForReview(wordId: string): void;
  addPersonalGroup(words: string[], reason?: string): void;
  removePersonalGroup(id: string): void;
  importPersonal(file: PersonalVocabularyFile): void;
  importProgress(incoming: AppState, mode: 'replace' | 'merge'): void;
  resetProgress(): void;
  setPreferences(p: Partial<Preferences>): void;
}

const Ctx = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const initial = useRef(loadState());
  const [state, setState] = useState<AppState>(initial.current.state);
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(
    initial.current.recoveredFromCorruption
      ? 'ข้อมูลความคืบหน้าในเบราว์เซอร์เสียหายและถูกรีเซ็ต (สำเนาข้อมูลเดิมถูกเก็บไว้ใน LocalStorage)'
      : null,
  );
  // Always operate on the latest state inside callbacks fired in quick succession.
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    loadDataset().then(setDataset, (e: Error) => setLoadError(e.message));
  }, []);

  const commit = useCallback((next: AppState) => {
    stateRef.current = next;
    setState(next);
    if (!saveState(next)) setStorageWarning('บันทึกข้อมูลลง LocalStorage ไม่สำเร็จ (พื้นที่เต็มหรือถูกปิดใช้งาน) – กรุณาส่งออกข้อมูลสำรอง');
  }, []);

  const index = useMemo(
    () => (dataset ? buildIndex(dataset, { importedVocabulary: state.importedVocabulary, personalGroups: state.personalGroups }) : null),
    [dataset, state.importedVocabulary, state.personalGroups],
  );

  const store: Store = useMemo(
    () => ({
      dataset,
      index,
      loadError,
      state,
      storageWarning,
      dismissStorageWarning: () => setStorageWarning(null),
      answer(q, selectedIndex) {
        const correct = selectedIndex === q.correctIndex;
        const outcome = applyAnswer(stateRef.current, { wordId: q.wordId, selectedId: q.options[selectedIndex].wordId, correct });
        commit(outcome.state);
        return outcome;
      },
      rememberQuestion(q) {
        commit({ ...stateRef.current, recentQuestions: recordQuestion(stateRef.current.recentQuestions, q) });
      },
      toggleBookmark(id) {
        commit(setFlag(stateRef.current, id, 'bookmarked', !stateRef.current.progress[id]?.bookmarked));
      },
      toggleMarkForReview(id) {
        commit(setFlag(stateRef.current, id, 'markedForReview', !stateRef.current.progress[id]?.markedForReview));
      },
      addPersonalGroup(words, reason) {
        const unique = [...new Set(words)];
        if (unique.length < 2) return;
        const s = stateRef.current;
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
        const s = stateRef.current;
        commit({ ...s, personalGroups: s.personalGroups.filter((g) => g.id !== id) });
      },
      importPersonal(file) {
        if (!index) return;
        commit({ ...stateRef.current, ...mergePersonalImport(stateRef.current, file, index) });
      },
      importProgress(incoming, mode) {
        commit(mode === 'replace' ? incoming : mergeStates(stateRef.current, incoming));
      },
      resetProgress() {
        const s = stateRef.current;
        // keep imported vocabulary, personal groups and preferences: only learning progress resets
        commit({ ...createInitialState(), importedVocabulary: s.importedVocabulary, personalGroups: s.personalGroups, preferences: s.preferences });
      },
      setPreferences(p) {
        commit({ ...stateRef.current, preferences: { ...stateRef.current.preferences, ...p } });
      },
    }),
    [dataset, index, loadError, state, storageWarning, commit],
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
