import { Loader2 } from 'lucide-react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/common/Layout';
import { AppStoreProvider, useAppStore } from './hooks/useAppStore';
import { useTheme } from './hooks/useTheme';
import { DashboardPage } from './pages/DashboardPage';
import { DataPage } from './pages/DataPage';
import { LibraryPage } from './pages/LibraryPage';
import { QuizPage } from './pages/QuizPage';
import { VsBankPage } from './pages/VsBankPage';
import { WrongBankPage } from './pages/WrongBankPage';

function Routed() {
  const { index, loadError, state, activeDataset } = useAppStore();
  const location = useLocation();
  useTheme(state.preferences.theme);
  if (loadError)
    return (
      <div className="thai card mx-auto mt-10 max-w-md p-6 text-center">
        <p className="font-semibold text-incorrect">โหลดชุดคำศัพท์ไม่สำเร็จ</p>
        <p className="mt-1 text-sm text-muted">{loadError}</p>
      </div>
    );
  if (!index)
    return (
      <div className="flex h-[60vh] items-center justify-center text-muted" role="status">
        <Loader2 className="animate-spin" /> <span className="thai ml-2">กำลังโหลดคำศัพท์…</span>
      </div>
    );
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/practice" element={<Navigate to="/quiz" replace />} />
      {/* key forces a fresh session when the mode or pool changes */}
      <Route path="/quiz" element={<QuizPage key={`${location.key}-${activeDataset}`} />} />
      <Route path="/library" element={<LibraryPage />} />
      <Route path="/wrong" element={<WrongBankPage />} />
      <Route path="/vs" element={<VsBankPage />} />
      <Route path="/data" element={<DataPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <Layout>
          <Routed />
        </Layout>
      </BrowserRouter>
    </AppStoreProvider>
  );
}
