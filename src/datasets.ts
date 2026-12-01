/** Registry of independent vocabulary datasets. Each has its own file, IDs and learning progress. */
export type DatasetId = 'hsk5' | 'hsk3' | 'hsk4' | 'hsk5v3';

export interface DatasetInfo {
  id: DatasetId;
  label: string;
  shortLabel: string;
  description: string;
  file: string;
  /** official HSK 3.0 bands contained in the dataset (empty for the original HSK 5 file) */
  bands: number[];
}

export const DATASETS: Record<DatasetId, DatasetInfo> = {
  hsk3: {
    id: 'hsk3',
    label: 'HSK 3 (3.0)',
    shortLabel: 'HSK 3 (3.0)',
    description: 'HSK 3.0 Band 1–3 (GF0025-2021) · 2,245 รายการ',
    file: '/data/hsk3/vocabulary.json',
    bands: [1, 2, 3],
  },
  hsk4: {
    id: 'hsk4',
    label: 'HSK 4 (3.0)',
    shortLabel: 'HSK 4 (3.0)',
    description: 'HSK 3.0 Band 1–4 (GF0025-2021) · 3,245 รายการ',
    file: '/data/hsk4/vocabulary.json',
    bands: [1, 2, 3, 4],
  },
  hsk5v3: {
    id: 'hsk5v3',
    label: 'HSK 5 (3.0)',
    shortLabel: 'HSK 5 (3.0)',
    description: 'HSK 3.0 Band 1–5 (GF0025-2021) · 4,316 รายการ',
    file: '/data/hsk5v3/vocabulary.json',
    bands: [1, 2, 3, 4, 5],
  },
  hsk5: {
    id: 'hsk5',
    label: 'HSK 5 (Existing Dataset)',
    shortLabel: 'HSK 5 เดิม',
    description: 'HSK 2.0 ระดับ 5 + HSK 3.0 Band 5 (ชุดเดิม)',
    file: '/data/vocabulary.json',
    bands: [],
  },
};

export const DATASET_ORDER: DatasetId[] = ['hsk3', 'hsk4', 'hsk5v3', 'hsk5'];
export const DEFAULT_DATASET: DatasetId = 'hsk5';

export function isDatasetId(v: unknown): v is DatasetId {
  return v === 'hsk5' || v === 'hsk3' || v === 'hsk4' || v === 'hsk5v3';
}
