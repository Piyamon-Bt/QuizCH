import { describe, expect, it } from 'vitest';
import { STORAGE_KEY } from '../src/config';
import { applyAnswer } from '../src/services/progressService';
import {
  createInitialState,
  exportProgress,
  type KeyValueStore,
  loadState,
  mergeStates,
  parseProgressImport,
  saveState,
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
    expect(saveState(s, store)).toBe(true);
    const loaded = loadState(store).state;
    expect(loaded.progress[id].correctCount).toBe(1);
    expect(loaded.combo).toEqual({ current: 1, best: 1 });
  });
  it('recovers gracefully from corrupted data and backs it up', () => {
    const store = memoryStore({ [STORAGE_KEY]: '{not json' });
    const r = loadState(store);
    expect(r.state).toEqual(createInitialState());
    expect(r.recoveredFromCorruption).toBeTruthy();
    expect(store.data[r.recoveredFromCorruption!]).toBe('{not json');
  });
  it('sanitises partially malformed data instead of discarding it', () => {
    const store = memoryStore({
      [STORAGE_KEY]: JSON.stringify({ schemaVersion: 1, progress: { [id]: { attempts: 3, correctCount: 'x', status: 'weird' }, bad: 5 }, combo: { current: 4 } }),
    });
    const s = loadState(store).state;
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
    const r = parseProgressImport(exportProgress(s));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.state).toEqual(s);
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
