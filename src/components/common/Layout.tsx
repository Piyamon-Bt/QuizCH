import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsLeft, Menu, Moon, Sun } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { DATASETS } from '../../datasets';
import { useAppStore } from '../../hooks/useAppStore';
import { DatasetSelector } from './DatasetSelector';

export const PAGES = [
  { to: '/', label: 'ภาพรวม', icon: '🏠', end: true },
  { to: '/quiz', label: 'ฝึกครบทุกคำ', icon: '✍️' },
  { to: '/library', label: 'คลังคำศัพท์', icon: '📚' },
  { to: '/wrong', label: 'คำที่ตอบผิด', icon: '❌' },
  { to: '/vs', label: 'คำที่สับสนง่าย', icon: '🔀' },
  { to: '/data', label: 'ข้อมูลและการตั้งค่า', icon: '⚙️' },
];

function Sidebar({ onNavigate }: { onNavigate?(): void }) {
  const { state, setPreferences } = useAppStore();
  const dark = document.documentElement.classList.contains('dark');
  return (
    <div className="thai flex h-full flex-col px-2 py-3 text-sm">
      <div className="mb-3 flex items-center gap-2 rounded-md px-2 py-1.5 font-medium">
        <span className="flex h-5 w-5 items-center justify-center rounded bg-ink text-[11px] text-bg han">词</span>
        <span>HSK Vocabulary</span>
      </div>
      <div className="mb-4 px-1">
        <DatasetSelector />
      </div>
      <nav className="flex flex-col gap-px" aria-label="เมนูหลัก">
        {PAGES.map((p) => (
          <NavLink
            key={p.to}
            to={p.to}
            end={p.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-2 py-1 transition-colors ${isActive ? 'bg-secondary font-medium text-ink' : 'text-muted hover:bg-secondary hover:text-ink'}`
            }
          >
            <span className="w-5 text-center text-base">{p.icon}</span>
            {p.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-px pt-4">
        <button
          className="flex items-center gap-2 rounded-md px-2 py-1 text-left text-muted hover:bg-secondary hover:text-ink"
          onClick={() => setPreferences({ theme: dark ? 'light' : 'dark' })}
          title={state.preferences.theme === 'system' ? 'ตอนนี้ใช้ธีมตามระบบ' : undefined}
        >
          <span className="flex w-5 justify-center">{dark ? <Sun size={15} /> : <Moon size={15} />}</span>
          {dark ? 'โหมดสว่าง' : 'โหมดมืด'}
        </button>
        <p className="px-2 pt-2 text-[11px] leading-snug text-muted">ข้อมูลเก็บในเบราว์เซอร์นี้ · สำรองได้ที่หน้า “ข้อมูล”</p>
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { storageWarning, dismissStorageWarning, activeDataset } = useAppStore();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  const current = PAGES.find((p) => (p.end ? location.pathname === p.to : location.pathname.startsWith(p.to))) ?? PAGES[0];

  return (
    <div className="min-h-dvh lg:pl-60">
      <aside className="fixed inset-y-0 left-0 hidden w-60 border-r border-line bg-sidebar lg:block">
        <Sidebar />
      </aside>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
            <motion.aside
              className="absolute inset-y-0 left-0 w-64 max-w-[85%] border-r border-line bg-sidebar shadow-xl"
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'tween', duration: 0.2 }}
            >
              <button className="icon-btn absolute right-2 top-3" onClick={() => setOpen(false)} aria-label="ปิดเมนู">
                <ChevronsLeft size={16} />
              </button>
              <Sidebar onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="thai sticky top-0 z-30 flex h-11 items-center gap-1 bg-bg/90 px-3 text-sm backdrop-blur">
        <button className="icon-btn lg:hidden" onClick={() => setOpen(true)} aria-label="เปิดเมนู" aria-expanded={open}>
          <Menu size={17} />
        </button>
        <nav className="flex min-w-0 items-center gap-1 text-muted" aria-label="ตำแหน่งปัจจุบัน">
          <span className="truncate">{DATASETS[activeDataset].shortLabel}</span>
          <span>/</span>
          <span className="truncate text-ink">
            {current.icon} {current.label}
          </span>
        </nav>
      </header>

      {storageWarning && (
        <div className="thai mx-auto mb-2 max-w-[1100px] px-5 sm:px-12 lg:px-16">
          <div className="callout items-start justify-between bg-highlight text-sm">
            <span>⚠️ {storageWarning}</span>
            <button className="text-xs underline" onClick={dismissStorageWarning}>ปิด</button>
          </div>
        </div>
      )}
      <main className="mx-auto max-w-[1100px] px-5 pb-24 pt-8 sm:px-12 lg:px-16 lg:pt-12">{children}</main>
    </div>
  );
}
