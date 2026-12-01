import { AlertTriangle, Download, RotateCcw, Upload } from 'lucide-react';
import { type ChangeEvent, useRef, useState } from 'react';
import { ConfirmModal, Modal } from '../components/common/Modal';
import { PageTitle } from '../components/common/PageTitle';
import { useReadyStore } from '../hooks/useAppStore';
import { readFileText } from '../hooks/useFileReader';
import { downloadJson, exportProgress, parseProgressImport } from '../services/storageService';
import {
  exportPersonal,
  type ImportPreview,
  previewPersonalImport,
  validatePersonalFile,
} from '../services/vocabularyService';
import { DATASETS, isDatasetId } from '../datasets';
import type { PersistedState, ThemePreference } from '../types/progress';
import type { PersonalVocabularyFile } from '../types/vocabulary';
import { localDate } from '../utils/date';

export function DataPage() {
  const store = useReadyStore();
  const { state, index, dataset } = store;
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [personalPreview, setPersonalPreview] = useState<{ file: PersonalVocabularyFile; preview: ImportPreview; warnings: string[] } | null>(null);
  const [progressImport, setProgressImport] = useState<PersistedState | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const personalInput = useRef<HTMLInputElement>(null);
  const progressInput = useRef<HTMLInputElement>(null);

  async function onPersonalFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const v = validatePersonalFile(JSON.parse(await readFileText(f)));
      if (!v.ok) return setMessage({ ok: false, text: `ไฟล์ไม่ถูกต้อง: ${v.errors.slice(0, 5).join(' · ')}` });
      setPersonalPreview({ file: v.file, preview: previewPersonalImport(v.file, index), warnings: v.warnings });
    } catch {
      setMessage({ ok: false, text: 'อ่านไฟล์ไม่ได้ — ต้องเป็นไฟล์ JSON' });
    }
  }

  async function onProgressFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const r = parseProgressImport(await readFileText(f));
    if (!r.ok) return setMessage({ ok: false, text: r.error });
    setProgressImport(r.state);
  }

  const learnedWords = Object.values(state.progress).filter((p) => p.attempts > 0).length;

  return (
    <div className="thai space-y-5">
      <PageTitle>จัดการข้อมูล</PageTitle>
      {message && (
        <div className={`rounded-md border px-4 py-2 text-sm ${message.ok ? 'border-correct/40 bg-correct/10' : 'border-incorrect/40 bg-incorrect/10'}`} role="status">
          {message.text}
        </div>
      )}
      <div className="card flex gap-3 p-5 text-sm">
        <AlertTriangle className="shrink-0 text-accent" size={20} />
        <p>
          ความคืบหน้าทั้งหมดเก็บใน LocalStorage ของเบราว์เซอร์นี้เท่านั้น และ<b>ไม่ซิงค์ข้ามอุปกรณ์อัตโนมัติ</b> หากล้างข้อมูลเบราว์เซอร์หรือเปลี่ยนเครื่อง ให้ส่งออกไฟล์สำรองแล้วนำเข้าในอุปกรณ์ใหม่
        </p>
      </div>

      <section className="card space-y-4 p-6">
        <h2 className="heading-chip bg-n-blue-bg">💾 สำรอง / กู้คืนความคืบหน้า</h2>
        <p className="text-sm text-muted">ฝึกไปแล้ว {learnedWords.toLocaleString()} คำ · คอมโบสูงสุด {state.combo.best} · บันทึก {Object.keys(state.daily).length} วัน</p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => downloadJson(`hsk5-progress-${localDate()}.json`, exportProgress(store.persisted))}>
            <Download size={16} /> ส่งออกความคืบหน้า
          </button>
          <button className="btn-ghost" onClick={() => progressInput.current?.click()}>
            <Upload size={16} /> นำเข้าความคืบหน้า
          </button>
          <input ref={progressInput} type="file" accept="application/json,.json" className="hidden" onChange={onProgressFile} />
        </div>
      </section>

      <section className="card space-y-4 p-6">
        <h2 className="heading-chip bg-n-pink-bg">🔀 คำศัพท์และกลุ่ม VS ส่วนตัว</h2>
        <p className="text-sm text-muted">
          นำเข้าไฟล์ personal-vocabulary.json (เช่น ที่สร้างจาก ChatGPT) — ระบบตรวจสอบไฟล์ แสดงตัวอย่าง และรวมเข้ากับข้อมูลเดิมโดยไม่สร้างคำซ้ำและไม่ลบความคืบหน้า
          ตอนนี้มีคำส่วนตัว {state.importedVocabulary.length} คำ · กลุ่ม VS ส่วนตัว {state.personalGroups.length + (dataset.bundledPersonal.confusionGroups.length)} กลุ่ม
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => personalInput.current?.click()}>
            <Upload size={16} /> นำเข้าคำศัพท์
          </button>
          <button className="btn-ghost" onClick={() => downloadJson(`personal-vocabulary-${localDate()}.json`, JSON.stringify(exportPersonal(state), null, 2))}>
            <Download size={16} /> ส่งออกคำศัพท์ส่วนตัว
          </button>
          <input ref={personalInput} type="file" accept="application/json,.json" className="hidden" onChange={onPersonalFile} />
        </div>
      </section>

      <Preferences />

      <section className="card space-y-4 p-6">
        <h2 className="heading-chip bg-n-red-bg text-n-red">🗑️ รีเซ็ตความคืบหน้า</h2>
        <p className="text-sm text-muted">ลบสถิติ คอมโบ สตรีค และคลังคำที่ผิดทั้งหมด (คำศัพท์และกลุ่ม VS ส่วนตัวจะยังอยู่) — ควรส่งออกไฟล์สำรองก่อน</p>
        <button className="btn-danger" onClick={() => setConfirmReset(true)}>
          <RotateCcw size={16} /> รีเซ็ต
        </button>
      </section>

      <p className="text-center text-xs text-muted">
        ชุดข้อมูล: {index.masterCount.toLocaleString()} คำ
        {dataset.metadata && ` · HSK 5 ${dataset.metadata.sources.HSK5?.entries} รายการ · Band 5 ${dataset.metadata.sources.BAND5?.entries} รายการ · ซ้ำกัน ${dataset.metadata.overlap}`}
      </p>

      <Modal
        open={!!personalPreview}
        title="ตรวจสอบก่อนนำเข้า"
        onClose={() => setPersonalPreview(null)}
        footer={
          <>
            <button className="btn-ghost" onClick={() => setPersonalPreview(null)}>ยกเลิก</button>
            <button
              className="btn-primary"
              disabled={!personalPreview || (!personalPreview.preview.newWords.length && !personalPreview.preview.newGroups.length)}
              onClick={() => {
                if (!personalPreview) return;
                store.importPersonal(personalPreview.file);
                setMessage({ ok: true, text: `นำเข้าแล้ว: คำใหม่ ${personalPreview.preview.newWords.length} คำ, กลุ่มใหม่ ${personalPreview.preview.newGroups.length} กลุ่ม` });
                setPersonalPreview(null);
              }}
            >
              นำเข้า
            </button>
          </>
        }
      >
        {personalPreview && (
          <ul className="space-y-1.5">
            <li>คำศัพท์ใหม่: <b>{personalPreview.preview.newWords.length}</b> {personalPreview.preview.newWords.length > 0 && <span className="han text-muted">({personalPreview.preview.newWords.slice(0, 12).join('、')})</span>}</li>
            <li>คำที่มีอยู่แล้ว (ข้าม): {personalPreview.preview.existingWords.length}</li>
            <li>กลุ่ม VS ใหม่: <b>{personalPreview.preview.newGroups.length}</b></li>
            <li>กลุ่มที่มีอยู่แล้ว (ข้าม): {personalPreview.preview.duplicateGroups}</li>
            {personalPreview.preview.unknownGroupWords.length > 0 && (
              <li className="text-muted">
                คำในกลุ่มที่ไม่มีในชุดข้อมูล (จะแสดงเป็นคำเปรียบเทียบ แต่ไม่ใช้เป็นตัวเลือก): <span className="han">{personalPreview.preview.unknownGroupWords.join('、')}</span>
              </li>
            )}
            {personalPreview.warnings.map((w) => <li key={w} className="text-muted">{w}</li>)}
          </ul>
        )}
      </Modal>

      <Modal
        open={!!progressImport}
        title="นำเข้าความคืบหน้า"
        onClose={() => setProgressImport(null)}
        footer={
          <>
            <button className="btn-ghost" onClick={() => setProgressImport(null)}>ยกเลิก</button>
            <button className="btn-ghost" onClick={() => { store.importProgress(progressImport!, 'merge'); setProgressImport(null); setMessage({ ok: true, text: 'รวมความคืบหน้าแล้ว' }); }}>
              รวมกับข้อมูลปัจจุบัน
            </button>
            <button className="btn-danger" onClick={() => { store.importProgress(progressImport!, 'replace'); setProgressImport(null); setMessage({ ok: true, text: 'แทนที่ความคืบหน้าแล้ว' }); }}>
              แทนที่ทั้งหมด
            </button>
          </>
        }
      >
        {progressImport && (
          <p>
            ไฟล์นี้มีความคืบหน้า{' '}
            {Object.entries(progressImport.datasets)
              .map(([id, d]) => `${isDatasetId(id) ? DATASETS[id].shortLabel : id}: ${Object.values(d.progress).filter((p) => p.attempts > 0).length.toLocaleString()} คำ`)
              .join(' · ') || 'ว่าง'}{' '}
            · “รวม” จะเก็บข้อมูลล่าสุดของแต่ละคำจากทั้งสองฝั่ง · “แทนที่” จะลบข้อมูลในเบราว์เซอร์นี้ (ไฟล์สำรองรุ่นเก่าจะถูกนำเข้าเป็น HSK 5)
          </p>
        )}
      </Modal>

      <ConfirmModal
        open={confirmReset}
        title="ยืนยันการรีเซ็ต"
        message="ความคืบหน้าทั้งหมดในเบราว์เซอร์นี้จะถูกลบและกู้คืนไม่ได้ (ยกเว้นจากไฟล์สำรอง)"
        confirmLabel="รีเซ็ตความคืบหน้า"
        danger
        onConfirm={() => { store.resetProgress(); setMessage({ ok: true, text: 'รีเซ็ตแล้ว' }); }}
        onClose={() => setConfirmReset(false)}
      />
    </div>
  );
}

function Preferences() {
  const { state, setPreferences } = useReadyStore();
  const p = state.preferences;
  return (
    <section className="card space-y-4 p-6">
      <h2 className="heading-chip bg-n-yellow-bg">⚙️ การตั้งค่า</h2>
      <label className="flex items-center justify-between gap-3 text-sm">
        ธีม
        <select className="input w-auto" value={p.theme} onChange={(e) => setPreferences({ theme: e.target.value as ThemePreference })}>
          <option value="system">ตามระบบ</option>
          <option value="light">สว่าง</option>
          <option value="dark">มืด</option>
        </select>
      </label>
      <label className="flex items-center justify-between gap-3 text-sm">
        ไปข้อต่อไปอัตโนมัติเมื่อตอบถูก
        <input type="checkbox" checked={p.autoAdvance} onChange={(e) => setPreferences({ autoAdvance: e.target.checked })} className="h-5 w-5 accent-[var(--color-primary)]" />
      </label>
      <label className="flex items-center justify-between gap-3 text-sm">
        ความเร็วเสียงอ่าน
        <input type="range" min={0.5} max={1.2} step={0.05} value={p.speechRate} onChange={(e) => setPreferences({ speechRate: Number(e.target.value) })} />
      </label>
    </section>
  );
}
