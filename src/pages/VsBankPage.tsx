import { Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ConfirmModal, Modal } from '../components/common/Modal';
import { PageTitle } from '../components/common/PageTitle';
import { CompareView } from '../components/vocabulary/CompareView';
import { useReadyStore } from '../hooks/useAppStore';
import type { ConfusionGroup } from '../types/vocabulary';

const TYPE_TAG: Record<string, string> = { semantic: 'bg-n-blue-bg text-n-blue', visual: 'bg-n-purple-bg text-n-purple', phonetic: 'bg-n-orange-bg text-n-orange', collocation: 'bg-n-green-bg text-n-green', personal: 'bg-n-pink-bg text-n-pink' };
const TYPE_TH: Record<string, string> = { semantic: 'ความหมายใกล้กัน', visual: 'ตัวอักษรคล้ายกัน', phonetic: 'เสียงคล้ายกัน', collocation: 'การใช้คู่คำ', personal: 'ส่วนตัว' };

export function VsBankPage() {
  const { index, state, removePersonalGroup } = useReadyStore();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [compare, setCompare] = useState<ConfusionGroup | null>(null);
  const [removing, setRemoving] = useState<ConfusionGroup | null>(null);
  const [limit, setLimit] = useState(60);

  const personal = index.groups.filter((g) => g.personal);
  const predefined = useMemo(
    () => index.groups.filter((g) => !g.personal && (!type || g.type === type) && (!q || g.words.some((w) => w.includes(q.trim())))),
    [index.groups, q, type],
  );
  const learnedPairs = Object.values(state.wrongAnswers).length;
  const removable = new Set(state.personalGroups.map((g) => g.id));

  const GroupRow = ({ g }: { g: ConfusionGroup }) => (
    <li className="card thai flex flex-wrap items-center gap-2 px-5 py-4">
      <button className="flex flex-1 flex-wrap items-center gap-2 text-left" onClick={() => setCompare(g)}>
        {g.words.map((w, i) => (
          <span key={w} className="flex items-center gap-2">
            {i > 0 && <span className="text-xs text-muted">vs</span>}
            <span className={`han text-lg font-bold ${index.byHanzi.has(w) ? '' : 'text-muted'}`}>{w}</span>
          </span>
        ))}
        <span className={`tag ml-1 ${TYPE_TAG[g.type ?? 'semantic'] ?? 'bg-n-gray-bg text-n-gray'}`}>{TYPE_TH[g.type ?? 'semantic'] ?? g.type}</span>
      </button>
      {removable.has(g.id) && (
        <button className="icon-btn h-8 w-8 text-incorrect" onClick={() => setRemoving(g)} aria-label="ลบกลุ่ม">
          <Trash2 size={14} />
        </button>
      )}
    </li>
  );

  return (
    <div className="space-y-6">
      <PageTitle aside={<span className="thai max-w-xs text-sm text-muted">คำในกลุ่มเหล่านี้ถูกใช้เป็นตัวเลือกในการฝึก และอธิบายความต่างหลังตอบ</span>}>คำที่สับสนง่าย</PageTitle>
      <section className="space-y-2">
        <h2 className="heading-chip bg-n-pink-bg">📌 กลุ่มส่วนตัว ({personal.length})</h2>
        <p className="thai text-xs text-muted">
          มาจากการนำเข้าไฟล์ (เช่น จาก ChatGPT), personal-vocabulary.json ในโปรเจกต์ หรือกลุ่มที่คุณสร้างเอง — มีความสำคัญสูงสุดในการเลือกตัวเลือกหลอก
          {learnedPairs > 0 && ` · ระบบยังเรียนรู้คู่ที่คุณสับสนจริงอีก ${learnedPairs} คู่จากคำตอบที่ผิด`}
        </p>
        {personal.length ? (
          <>
            <ul className="space-y-2">{personal.map((g) => <GroupRow key={g.id} g={g} />)}</ul>
          </>
        ) : (
          <p className="thai text-sm text-muted">ยังไม่มี — เลือกคำในคลังศัพท์แล้วกด “สร้างกลุ่ม VS ส่วนตัว” หรือนำเข้าไฟล์ในหน้าข้อมูล</p>
        )}
      </section>
      <section className="space-y-3">
        <h2 className="heading-chip bg-n-rose-bg">📚 กลุ่มคำสับสนที่เตรียมไว้ ({index.groups.filter((g) => !g.personal).length})</h2>
        <div className="flex flex-wrap gap-2">
          <label className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input className="input thai pl-9" placeholder="ค้นหาคำ" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <select className="input thai w-auto" value={type} onChange={(e) => setType(e.target.value)} aria-label="ประเภท">
            <option value="">ทุกประเภท</option>
            {['semantic', 'visual', 'phonetic', 'collocation'].map((t) => (
              <option key={t} value={t}>{TYPE_TH[t]}</option>
            ))}
          </select>
        </div>
        <ul className="grid gap-2 md:grid-cols-2">
          {predefined.slice(0, limit).map((g) => <GroupRow key={g.id} g={g} />)}
        </ul>
        {predefined.length > limit && (
          <div className="text-center">
            <button className="btn-ghost thai" onClick={() => setLimit(limit + 120)}>แสดงเพิ่ม</button>
          </div>
        )}
      </section>
      <Modal open={!!compare} title="เปรียบเทียบคำศัพท์" onClose={() => setCompare(null)}>
        {compare && <CompareView words={compare.words} />}
      </Modal>
      <ConfirmModal
        open={!!removing}
        title="ลบกลุ่ม VS ส่วนตัว"
        message={<span>ลบกลุ่ม <span className="han">{removing?.words.join(' / ')}</span>? ความคืบหน้าการเรียนจะไม่ถูกลบ</span>}
        confirmLabel="ลบ"
        danger
        onConfirm={() => removing && removePersonalGroup(removing.id)}
        onClose={() => setRemoving(null)}
      />
    </div>
  );
}
