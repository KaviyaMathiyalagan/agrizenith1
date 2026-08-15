import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { LanguageSelector } from './components/LanguageSelector';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { UploadPage } from './pages/UploadPage';
import { PredictionResultPage } from './pages/PredictionResultPage';
import { HistoryPage } from './pages/HistoryPage';
import { DiseaseLibraryPage } from './pages/DiseaseLibraryPage';
import { ModelDocsPage } from './pages/ModelDocsPage';
import { ProfilePage } from './pages/ProfilePage';
import { PredictResponse } from './types';
import {
  Leaf,
  LayoutDashboard,
  Upload,
  History,
  BookOpen,
  Cpu,
  User,
  LogOut,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

function AppContent() {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useLanguage();
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [selectedResultData, setSelectedResultData] = useState<PredictResponse | null>(null);
  const [selectedPredictionId, setSelectedPredictionId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const navigateTo = (
    tab: string,
    params?: { resultData?: PredictResponse; predictionId?: string }
  ) => {
    if (params?.resultData) {
      setSelectedResultData(params.resultData);
    }
    if (params?.predictionId) {
      setSelectedPredictionId(params.predictionId);
    } else if (tab !== 'result') {
      setSelectedPredictionId(null);
    }

    setCurrentTab(tab);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    setCurrentTab('landing');
    setMobileSidebarOpen(false);
  };

  // Unauthenticated layout (Landing, Login, Register)
  if (!isAuthenticated && ['landing', 'login', 'register'].includes(currentTab)) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
        {/* Sleek Minimal Header for Guest Mode */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
          <div
            onClick={() => navigateTo('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-emerald-950 block leading-tight">AgriZenith</span>
              <span className="text-[10px] text-emerald-600 font-mono block -mt-0.5 font-semibold uppercase tracking-wider">
                Smart Plant Health AI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <button
              onClick={() => navigateTo('login')}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-emerald-700 transition-colors"
            >
              {t('login')}
            </button>
            <button
              onClick={() => navigateTo('register')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all"
            >
              {t('getStarted')}
            </button>
          </div>
        </header>

        <main className="flex-1">
          {currentTab === 'landing' && <LandingPage onNavigate={navigateTo} />}
          {currentTab === 'login' && <LoginPage onNavigate={navigateTo} />}
          {currentTab === 'register' && <RegisterPage onNavigate={navigateTo} />}
        </main>
      </div>
    );
  }

  // Active Tab Title mapping for Breadcrumb
  const tabTitles: Record<string, string> = {
    dashboard: t('dashboard'),
    upload: t('predict'),
    result: t('predictionResultTitle'),
    history: t('history'),
    diseases: t('diseaseLibrary'),
    'model-docs': t('modelDocs'),
    profile: t('profile')
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Sleek Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Brand Header */}
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          <div
            onClick={() => navigateTo('dashboard')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200 shrink-0">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-emerald-950 block leading-tight">
                AgriZenith
              </span>
              <span className="text-[10px] text-emerald-700 font-mono font-bold tracking-wider uppercase">
                Plant Health AI
              </span>
            </div>
          </div>

          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="md:hidden p-1.5 text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <button
            onClick={() => navigateTo('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              currentTab === 'dashboard'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-emerald-600" />
            <span>{t('dashboard')}</span>
          </button>

          <button
            onClick={() => navigateTo('upload')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              currentTab === 'upload'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4 text-emerald-600" />
            <span>{t('predict')}</span>
          </button>

          <button
            onClick={() => navigateTo('history')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              currentTab === 'history'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <History className="w-4 h-4 text-emerald-600" />
            <span>{t('history')}</span>
          </button>

          <button
            onClick={() => navigateTo('diseases')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              currentTab === 'diseases'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>{t('diseaseLibrary')}</span>
          </button>

          <button
            onClick={() => navigateTo('model-docs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              currentTab === 'model-docs'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-4 h-4 text-emerald-600" />
            <span>{t('modelDocs')}</span>
          </button>

          <button
            onClick={() => navigateTo('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              currentTab === 'profile'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4 text-emerald-600" />
            <span>{t('profile')}</span>
          </button>
        </nav>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-slate-100 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-2 py-1">
            <span>{t('language')}</span>
            <LanguageSelector />
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Sleek Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 text-slate-500 hover:text-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Path */}
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <span>AgriZenith</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-emerald-800 font-bold">
                {tabTitles[currentTab] || t('dashboard')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />

            {/* User Profile Info Badge */}
            {user && (
              <div
                onClick={() => navigateTo('profile')}
                className="flex items-center gap-3 cursor-pointer p-1 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold leading-none text-slate-900">{user.name}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{user.email}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-extrabold text-xs shadow-sm ring-2 ring-emerald-100">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Scrollable View Container */}
        <main className="flex-1 overflow-y-auto">
          {currentTab === 'dashboard' && <DashboardPage onNavigate={navigateTo} />}

          {currentTab === 'upload' && (
            <ProtectedRoute onNavigate={navigateTo}>
              <UploadPage onNavigate={navigateTo} />
            </ProtectedRoute>
          )}

          {currentTab === 'result' && (
            <ProtectedRoute onNavigate={navigateTo}>
              <PredictionResultPage
                predictionData={selectedResultData}
                predictionId={selectedPredictionId}
                onNavigate={navigateTo}
              />
            </ProtectedRoute>
          )}

          {currentTab === 'history' && (
            <ProtectedRoute onNavigate={navigateTo}>
              <HistoryPage onNavigate={navigateTo} />
            </ProtectedRoute>
          )}

          {currentTab === 'diseases' && <DiseaseLibraryPage onNavigate={navigateTo} />}

          {currentTab === 'model-docs' && <ModelDocsPage onNavigate={navigateTo} />}

          {currentTab === 'profile' && (
            <ProtectedRoute onNavigate={navigateTo}>
              <ProfilePage onNavigate={navigateTo} />
            </ProtectedRoute>
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}
