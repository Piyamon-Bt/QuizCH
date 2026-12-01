import { describe, expect, it } from 'vitest';
import { STORAGE_KEY } from '../src/config';
import { applyAnswer } from '../src/services/progressService';
import {
  createInitialPersisted,
  createInitialState,
  exportProgress,
  type KeyValueStore,
  loadState,
  mergeStates,
  parseProgressImport,
  saveState,
  V1_BACKUP_KEY,
  viewOf,
  withView,
} from '../src/services/storageService';
import {
  buildIndex,
  exportPersonal,
  mergePersonalImport,
  previewPersonalImport,
  validatePersonalFile,
} from '../src/services/vocabularyService';
import { dataset, word, WORDS } from './fixtures';

function memoryStore(init: Record<string, string> = {}): KeyValueStore & { data: Record<string, string> } {
  const data = { ...init };
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => void (data[k] = v), removeItem: (k) => void delete data[k] };
}

const id = 'vocab-偶尔';

describe('progress persistence', () => {
  it('round-trips state through storage', () => {
    const store = memoryStore();
    let s = createInitialState();
    s = applyAnswer(s, { wordId: id, selectedId: id, correct: true }).state;
    expect(saveState(withView(createInitialPersisted(), 'hsk5', s), store)).toBe(true);
    const loaded = viewOf(loadState(store).state, 'hsk5');
    expect(loaded.progress[id].correctCount).toBe(1);
    expect(loaded.combo).toEqual({ current: 1, best: 1 });
  });
  it('recovers gracefully from corrupted data and backs it up', () => {
    const store = memoryStore({ [STORAGE_KEY]: '{not json' });
    const r = loadState(store);
    expect(r.state).toEqual(createInitialPersisted());
    expect(r.recoveredFromCorruption).toBeTruthy();
    expect(store.data[r.recoveredFromCorruption!]).toBe('{not json');
  });
  it('sanitises partially malformed data instead of discarding it', () => {
    const store = memoryStore({
      [STORAGE_KEY]: JSON.stringify({ schemaVersion: 1, progress: { [id]: { attempts: 3, correctCount: 'x', status: 'weird' }, bad: 5 }, combo: { current: 4 } }),
    });
    const s = viewOf(loadState(store).state, 'hsk5');
    expect(s.progress[id].attempts).toBe(3);
    expect(s.progress[id].correctCount).toBe(0);
    expect(s.progress[id].status).toBe('new');
    expect(s.progress.bad).toBeUndefined();
    expect(s.combo).toEqual({ current: 4, best: 4 });
    expect(s.preferences.dailyTarget).toBeGreaterThan(0);
  });
});

describe('progress export / import', () => {
  const s = applyAnswer(createInitialState(), { wordId: id, selectedId: 'vocab-偶然', correct: false }).state;
  it('exports and re-imports losslessly', () => {
    const p = withView(createInitialPersisted(), 'hsk5', s);
    const r = parseProgressImport(exportProgress(p));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.state).toEqual(p);
  });
  it('imports an old v1 backup into the HSK 5 slot', () => {
    const v1 = JSON.stringify({ kind: 'hsk5-trainer-progress', schemaVersion: 1, exportedAt: '2026-11-29', state: { ...s, schemaVersion: 1 } });
    const r = parseProgressImport(v1);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(viewOf(r.state, 'hsk5').progress[id].wrongCount).toBe(1);
      expect(Object.keys(r.state.datasets)).toEqual(['hsk5']);
    }
  });
  it('rejects foreign files', () => {
    expect(parseProgressImport('{"hello":1}').ok).toBe(false);
    expect(parseProgressImport('nope').ok).toBe(false);
  });
  it('merges two devices keeping the newest record per word', () => {
    const a = applyAnswer(createInitialState(), { wordId: id, selectedId: id, correct: true, now: new Date('2026-11-01') }).state;
    const b = applyAnswer(createInitialState(), { wordId: id, selectedId: id, correct: false, now: new Date('2026-11-05') }).state;
    const b2 = applyAnswer(b, { wordId: 'vocab-采取', selectedId: 'vocab-采取', correct: true, now: new Date('2026-11-05') }).state;
    const m = mergeStates(a, b2);
    expect(m.progress[id].wrongCount).toBe(1);
    expect(m.progress['vocab-采取']).toBeDefined();
    expect(Object.keys(m.wrongAnswers)).toHaveLength(1);
  });
});

describe('personal vocabulary import', () => {
  const file = {
    schemaVersion: 1,
    updatedAt: '2026-11-29',
    vocabulary: [
      { hanzi: '偶尔', pinyin: "ǒu'ěr", meaning_th: ['ซ้ำ'] },
      { hanzi: '竟然', pinyin: 'jìngrán', quiz_th: 'คาดไม่ถึงเลยว่า', meaning_th: ['คาดไม่ถึง'] },
    ],
    confusionGroups: [
      { id: 'personal-001', words: ['偶尔', '偶然'], priority: 10, reason: 'asked', explanation_th: { 偶尔: 'a', 偶然: 'b' } },
      { id: 'dup', words: ['偶然', '偶尔'], priority: 10 },
    ],
  };

  it('validates files', () => {
    expect(validatePersonalFile({}).ok).toBe(false);
    expect(validatePersonalFile({ schemaVersion: 1, vocabulary: [{ hanzi: 'abc', pinyin: 'x' }], confusionGroups: [] }).ok).toBe(false);
    expect(validatePersonalFile({ schemaVersion: 99, vocabulary: [], confusionGroups: [] }).ok).toBe(false);
    expect(validatePersonalFile(file).ok).toBe(true);
  });

  it('previews and merges without duplicates while preserving progress', () => {
    const v = validatePersonalFile(file);
    if (!v.ok) throw new Error('invalid');
    let state = applyAnswer(createInitialState(), { wordId: id, selectedId: id, correct: true }).state;
    const index = buildIndex(dataset(), state);
    const preview = previewPersonalImport(v.file, index);
    expect(preview.newWords).toEqual(['竟然']);
    expect(preview.existingWords).toEqual(['偶尔']);
    expect(preview.newGroups).toHaveLength(2); // the file's own duplicate is collapsed on merge
    state = { ...state, ...mergePersonalImport(state, v.file, index) };
    expect(state.importedVocabulary.map((x) => x.hanzi)).toEqual(['竟然']);
    expect(state.personalGroups).toHaveLength(1);
    expect(state.progress[id].correctCount).toBe(1);
    // importing again is idempotent
    const again = mergePersonalImport(state, v.file, buildIndex(dataset(), state));
    expect(again.importedVocabulary).toHaveLength(1);
    expect(again.personalGroups).toHaveLength(1);
    // imported words become quizzable, without duplicating master headwords
    const idx = buildIndex(dataset(), state);
    expect(idx.byHanzi.get('竟然')?.primary_source).toBe('PERSONAL');
    expect(idx.masterCount).toBe(WORDS.length);
    expect(idx.words).toHaveLength(WORDS.length + 1);
    // export → validate → round trip
    expect(validatePersonalFile(JSON.parse(JSON.stringify(exportPersonal(state)))).ok).toBe(true);
  });
});

describe('dataset updates', () => {
  it('keeps progress when the master dataset is reordered or extended', () => {
    let state = createInitialState();
    state = applyAnswer(state, { wordId: id, selectedId: id, correct: true }).state;
    const updated = dataset({ vocabulary: [word('新词', 'xīncí', 'คำใหม่'), ...[...WORDS].reverse()] });
    const index = buildIndex(updated, state);
    expect(index.byId.get(id)?.hanzi).toBe('偶尔');
    expect(state.progress[index.byHanzi.get('偶尔')!.id].correctCount).toBe(1);
    expect(index.byHanzi.get('新词')!.id).toBe('vocab-新词');
  });
});

describe('schema v2: independent datasets', () => {
  it('migrates v1 LocalStorage into the HSK 5 slot without losing anything and keeps a backup', () => {
    let v1 = createInitialState();
    v1 = applyAnswer(v1, { wordId: id, selectedId: 'vocab-偶然', correct: false }).state;
    v1 = applyAnswer(v1, { wordId: id, selectedId: id, correct: true }).state;
    const raw = JSON.stringify({ ...v1, schemaVersion: 1 });
    const store = memoryStore({ [STORAGE_KEY]: raw });
    const r = loadState(store);
    expect(r.migratedFromV1).toBe(V1_BACKUP_KEY);
    expect(store.data[V1_BACKUP_KEY]).toBe(raw);
    const view = viewOf(r.state, 'hsk5');
    expect(view.progress[id]).toEqual(v1.progress[id]);
    expect(view.wrongAnswers).toEqual(v1.wrongAnswers);
    expect(view.combo).toEqual(v1.combo);
    expect(view.daily).toEqual(v1.daily);
    expect(r.state.activeDataset).toBe('hsk5');
  });
  it('keeps progress, combo and wrong answers separate per dataset (same Chinese word)', () => {
    let p = createInitialPersisted();
    const h5 = applyAnswer(viewOf(p, 'hsk5'), { wordId: 'vocab-爱好', selectedId: 'vocab-爱好', correct: true }).state;
    p = withView(p, 'hsk5', h5);
    const h4 = applyAnswer(viewOf(p, 'hsk4'), { wordId: 'hsk4-爱好', selectedId: 'hsk4-爱', correct: false }).state;
    p = withView(p, 'hsk4', h4);
    expect(viewOf(p, 'hsk5').combo.best).toBe(1);
    expect(viewOf(p, 'hsk4').combo).toEqual({ current: 0, best: 0 });
    expect(viewOf(p, 'hsk5').wrongAnswers).toEqual({});
    expect(Object.keys(viewOf(p, 'hsk4').wrongAnswers)).toHaveLength(1);
    expect(viewOf(p, 'hsk4').progress['vocab-爱好']).toBeUndefined();
    // global data (personal groups, preferences, streak) is shared
    expect(viewOf(p, 'hsk4').streak).toEqual(viewOf(p, 'hsk5').streak);
  });
});
