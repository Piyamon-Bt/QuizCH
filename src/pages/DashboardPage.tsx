import { ArrowUpRight, ChevronDown, Maximize2, SlidersHorizontal } from 'lucide-react';
import { type ReactNode, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { DatasetSelector } from '../components/common/DatasetSelector';
import { PageTitle } from '../components/common/PageTitle';
import { DATASETS } from '../datasets';
import { ProgressBar } from '../components/common/ProgressBar';
import { AccuracyTrend, ActivityChart } from '../components/dashboard/ActivityChart';
import { StatusDistribution } from '../components/dashboard/StatusDistribution';
import { useReadyStore } from '../hooks/useAppStore';
import { computeStats, displayStreak } from '../services/progressService';

const pct = (x: number | null) => (x === null ? '—' : `${Math.round(x * 100)}%`);

/** Notion toggle block. */
function Toggle({ title, children, open = false, tone = 'blue' }: { title: string; children: ReactNode; open?: boolean; tone?: 'blue' | 'plain' }) {
  return (
    <details open={open} className={`group thai ${tone === 'blue' ? 'toggle-block' : 'px-3 py-1'}`}>
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded py-1 font-semibold hover:bg-secondary [&::-webkit-details-marker]:hidden">
        <span className="inline-block text-xs transition-transform group-open:rotate-90">▶</span>
        {title}
      </summary>
      <div className="pb-2 pl-6 pt-1">{children}</div>
    </details>
  );
}

/** Notion gallery card: cover area + icon/title footer. */
function GalleryCard({ to, cover, icon, title }: { to: string; cover: ReactNode; icon: string; title: string }) {
  return (
    <Link to={to} className="card block overflow-hidden transition-shadow hover:shadow-[0_2px_10px_rgba(15,15,15,0.08)]">
      <div className="flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-line">{cover}</div>
      <div className="thai flex items-center gap-2 px-3 py-2.5 text-[15px]">
        <span>{icon}</span>
        {title}
      </div>
    </Link>
  );
}

export function DashboardPage() {
  const { state, index, activeDataset } = useReadyStore();
  const info = DATASETS[activeDataset];
  const stats = useMemo(() => computeStats(state, index), [state, index]);
  const total = stats.totalVocabulary + stats.personalWords;
  const remaining = total - stats.correctAtLeastOnce;
  const top = stats.topConfusions[0];
  const todayAcc = stats.todayAnswered ? stats.todayCorrect / stats.todayAnswered : null;

  const links = [
    { to: '/quiz', icon: '✍️', label: 'ฝึกครบทุกคำ' },
    { to: '/library', icon: '📚', label: 'คลังคำศัพท์' },
    { to: '/wrong', icon: '❌', label: 'คำที่ตอบผิด' },
    { to: '/vs', icon: '🔀', label: 'คำที่สับสนง่าย' },
    { to: '/data', icon: '⚙️', label: 'สำรองข้อมูลและการตั้งค่า' },
  ];

  return (
    <div>
      <PageTitle aside={<div className="mt-3 flex flex-wrap items-center gap-3"><DatasetSelector compact /><span className="text-sm">{info.description} · ความคืบหน้าแยกกันในแต่ละชุด</span></div>}>
        {info.label}
      </PageTitle>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
        {/* main column */}
        <div className="thai min-w-0">
          <h2 className="heading-chip mb-3 bg-n-rose-bg text-ink">
            <span>📝</span> สรุปหน้านี้
          </h2>
          <ul className="list-disc space-y-1 pl-6 text-[15px] marker:text-ink">
            <li>
              คำศัพท์ทั้งหมด <b>{total.toLocaleString()}</b> คำ ({info.description})
            </li>
            <li>
              ตอบถูกแล้ว <b>{stats.correctAtLeastOnce.toLocaleString()}</b> คำ · เหลือ <b>{remaining.toLocaleString()}</b> คำ
            </li>
            <li>
              จำได้แล้ว <b>{stats.mastered.toLocaleString()}</b> คำ · ถึงรอบทบทวน <b>{stats.dueForReview}</b> คำ
            </li>
          </ul>
          <div className="mt-4 max-w-md">
            <ProgressBar value={stats.correctAtLeastOnce} max={total} label="ความคืบหน้า (ตอบถูกอย่างน้อย 1 ครั้ง)" />
          </div>

          <hr className="my-5 border-line" />
          <h2 className="heading-chip mb-2 bg-n-rose-bg text-ink">
            <span>📌</span> ลิงก์ด่วน
          </h2>
          <div className="flex flex-col items-start">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="page-link">
                <span className="relative">
                  {l.icon}
                  <ArrowUpRight size={10} className="absolute -bottom-0.5 -right-1 text-muted" strokeWidth={3} />
                </span>
                <span className="border-b border-line">{l.label}</span>
              </Link>
            ))}
          </div>
          <hr className="my-5 border-line" />

          <div className="space-y-2">
            <section className="card mb-4 p-4">
              <h3 className="heading-chip mb-3 bg-n-yellow-bg text-ink">
                <span>☀️</span> วันนี้
              </h3>
              <ul className="list-disc space-y-1.5 pl-6 text-[15px]">
                <li>
                  ตอบไป {stats.todayAnswered} ข้อ · ถูก {stats.todayCorrect} ข้อ <span className="tag bg-n-green-bg text-n-green">{pct(todayAcc)}</span>
                </li>
                <li>
                  ทบทวนแล้ว {stats.todayReviewed} คำ · ถึงรอบทบทวน <span className="tag bg-n-orange-bg text-n-orange">{stats.dueForReview} คำ</span>
                </li>
                <li>
                  คอมโบตอนนี้ <span className="tag bg-n-yellow-bg text-n-yellow">🔥 {state.combo.current}</span> · สูงสุด {state.combo.best}
                </li>
                <li>
                  เรียนต่อเนื่อง <span className="tag bg-n-pink-bg text-n-pink">{displayStreak(state.streak)} วัน</span> (สูงสุด {state.streak.best} วัน)
                </li>
                <li>
                  ความแม่นยำรวม <span className="tag bg-n-blue-bg text-n-blue">{pct(stats.overallAccuracy)}</span>
                </li>
              </ul>
            </section>
            <Toggle title="กิจกรรม 14 วันล่าสุด" tone="plain">
              <ActivityChart data={stats.activity} />
            </Toggle>
            <Toggle title="แนวโน้มความแม่นยำ" tone="plain">
              <AccuracyTrend data={stats.activity} />
            </Toggle>
            <Toggle title="สถานะการเรียน" tone="plain">
              <StatusDistribution dist={stats.statusDistribution} />
            </Toggle>
          </div>
        </div>

        {/* right column */}
        <aside className="thai min-w-0">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="heading-chip bg-n-rose-bg text-ink">
              <span>📊</span> ความคืบหน้า
            </h2>
            <div className="flex items-center gap-1">
              <Link to="/library" className="icon-btn" aria-label="เปิดคลังคำศัพท์">
                <Maximize2 size={15} />
              </Link>
              <Link to="/data" className="icon-btn" aria-label="ตั้งค่า">
                <SlidersHorizontal size={15} />
              </Link>
              <Link to="/quiz" className="btn-primary ml-1 gap-0 p-0">
                <span className="px-3 py-1.5">เริ่มฝึก</span>
                <span className="border-l border-white/30 px-1.5 py-1.5">
                  <ChevronDown size={14} />
                </span>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <GalleryCard
              to="/quiz"
              icon="✍️"
              title="ฝึกครบทุกคำ"
              cover={
                <div className="flex h-full w-full flex-col items-center justify-center bg-n-rose-bg text-n-rose">
                  <span className="display text-4xl tabular-nums">{stats.correctAtLeastOnce.toLocaleString()}</span>
                  <span className="text-sm opacity-75">/ {total.toLocaleString()} คำ</span>
                </div>
              }
            />
            <GalleryCard
              to="/library"
              icon="🏆"
              title="จำได้แล้ว"
              cover={
                <div className="flex h-full w-full flex-col items-center justify-center bg-n-green-bg text-n-green">
                  <span className="display text-4xl tabular-nums">{stats.mastered.toLocaleString()}</span>
                  <span className="text-sm opacity-75">คำ</span>
                </div>
              }
            />
            <GalleryCard
              to="/wrong"
              icon="🔀"
              title="คู่ที่สับสนบ่อยที่สุด"
              cover={
                <div className="flex h-full w-full flex-col items-center justify-center bg-n-blue-bg text-n-blue">
                  {top ? (
                    <>
                      <span className="han text-4xl">
                        {index.byId.get(top.wordId)?.hanzi} · {index.byId.get(top.selectedId)?.hanzi ?? '?'}
                      </span>
                      <span className="text-sm opacity-75">{top.count} ครั้ง</span>
                    </>
                  ) : (
                    <span className="text-sm opacity-75">ยังไม่มีข้อมูล</span>
                  )}
                </div>
              }
            />
            <GalleryCard
              to="/quiz"
              icon="🔥"
              title="คอมโบสูงสุด"
              cover={
                <div className="flex h-full w-full flex-col items-center justify-center bg-n-yellow-bg text-n-yellow">
                  <span className="display text-4xl tabular-nums">{state.combo.best}</span>
                  <span className="text-sm opacity-75">ข้อติดกัน</span>
                </div>
              }
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
