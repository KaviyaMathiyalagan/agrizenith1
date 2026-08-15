import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import {
  Leaf,
  LayoutDashboard,
  Upload,
  History,
  BookOpen,
  User,
  LogOut,
  Menu,
  X,
  Cpu,
  LogIn,
  UserPlus
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onNavigate }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: string) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    onNavigate('landing');
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-emerald-950/95 backdrop-blur-md text-white border-b border-emerald-800/60 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div
            onClick={() => handleNav(isAuthenticated ? 'dashboard' : 'landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Leaf className="w-6 h-6 text-emerald-950" />
            </div>
            <div>
              <div className="font-extrabold text-lg tracking-tight leading-none text-white group-hover:text-emerald-300 transition-colors">
                AgriZenith
              </div>
              <span className="text-[10px] text-emerald-300/80 tracking-wider uppercase font-mono block mt-0.5">
                AI Plant Disease Prediction
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => handleNav('dashboard')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    currentTab === 'dashboard'
                      ? 'bg-emerald-800/80 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                  {t('dashboard')}
                </button>

                <button
                  onClick={() => handleNav('upload')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    currentTab === 'upload'
                      ? 'bg-emerald-800/80 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <Upload className="w-4 h-4 text-emerald-400" />
                  {t('predict')}
                </button>

                <button
                  onClick={() => handleNav('history')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    currentTab === 'history'
                      ? 'bg-emerald-800/80 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <History className="w-4 h-4 text-emerald-400" />
                  {t('history')}
                </button>

                <button
                  onClick={() => handleNav('diseases')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    currentTab === 'diseases'
                      ? 'bg-emerald-800/80 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  {t('diseaseLibrary')}
                </button>

                <button
                  onClick={() => handleNav('model-docs')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    currentTab === 'model-docs'
                      ? 'bg-emerald-800/80 text-white shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  {t('modelDocs')}
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNav('landing')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    currentTab === 'landing' ? 'text-emerald-300 font-bold' : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  {t('home')}
                </button>
                <button
                  onClick={() => handleNav('diseases')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-emerald-100 hover:text-white"
                >
                  {t('diseaseLibrary')}
                </button>
                <button
                  onClick={() => handleNav('model-docs')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-emerald-100 hover:text-white"
                >
                  {t('modelDocs')}
                </button>
              </>
            )}
          </nav>

          {/* User Controls, Language Selector & Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSelector />

            {isAuthenticated ? (
              <div className="flex items-center gap-2 pl-2 border-l border-emerald-800">
                <button
                  onClick={() => handleNav('profile')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors ${
                    currentTab === 'profile'
                      ? 'border-emerald-400 bg-emerald-800/90 text-white'
                      : 'border-emerald-700/80 bg-emerald-900/40 text-emerald-100 hover:bg-emerald-800/60'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-500 text-emerald-950 font-bold text-xs flex items-center justify-center">
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-xs font-semibold max-w-[100px] truncate">{user?.name}</span>
                </button>

                <button
                  onClick={handleLogout}
                  title={t('logout')}
                  className="p-2 text-emerald-300 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('logout')}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNav('login')}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-200 hover:text-white transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  {t('login')}
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-md transition-all transform hover:scale-[1.02]"
                >
                  <UserPlus className="w-4 h-4" />
                  {t('getStarted')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Right Bar: Language & Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSelector />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-emerald-200 hover:text-white rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-emerald-950 border-b border-emerald-800 px-4 pt-2 pb-6 space-y-3">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 py-2 px-3 border-b border-emerald-800/80 mb-2">
                <div className="w-8 h-8 rounded-full bg-emerald-400 text-emerald-950 font-bold flex items-center justify-center">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">{user?.name}</div>
                  <div className="text-xs text-emerald-300/70">{user?.email}</div>
                </div>
              </div>

              <button
                onClick={() => handleNav('dashboard')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                  currentTab === 'dashboard' ? 'bg-emerald-800 text-white' : 'text-emerald-200'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                {t('dashboard')}
              </button>

              <button
                onClick={() => handleNav('upload')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                  currentTab === 'upload' ? 'bg-emerald-800 text-white' : 'text-emerald-200'
                }`}
              >
                <Upload className="w-4 h-4 text-emerald-400" />
                {t('predict')}
              </button>

              <button
                onClick={() => handleNav('history')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                  currentTab === 'history' ? 'bg-emerald-800 text-white' : 'text-emerald-200'
                }`}
              >
                <History className="w-4 h-4 text-emerald-400" />
                {t('history')}
              </button>

              <button
                onClick={() => handleNav('diseases')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                  currentTab === 'diseases' ? 'bg-emerald-800 text-white' : 'text-emerald-200'
                }`}
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                {t('diseaseLibrary')}
              </button>

              <button
                onClick={() => handleNav('model-docs')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                  currentTab === 'model-docs' ? 'bg-emerald-800 text-white' : 'text-emerald-200'
                }`}
              >
                <Cpu className="w-4 h-4 text-emerald-400" />
                {t('modelDocs')}
              </button>

              <button
                onClick={() => handleNav('profile')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold ${
                  currentTab === 'profile' ? 'bg-emerald-800 text-white' : 'text-emerald-200'
                }`}
              >
                <User className="w-4 h-4 text-emerald-400" />
                {t('profile')}
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 transition-colors mt-3"
              >
                <LogOut className="w-4 h-4" />
                {t('logout')}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => handleNav('landing')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-emerald-100"
              >
                {t('home')}
              </button>
              <button
                onClick={() => handleNav('diseases')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-emerald-100"
              >
                {t('diseaseLibrary')}
              </button>
              <button
                onClick={() => handleNav('model-docs')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-emerald-100"
              >
                {t('modelDocs')}
              </button>
              <div className="pt-3 border-t border-emerald-800 flex flex-col gap-2">
                <button
                  onClick={() => handleNav('login')}
                  className="w-full py-2 text-center text-xs font-semibold text-emerald-200 bg-emerald-900/60 rounded-lg"
                >
                  {t('login')}
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="w-full py-2 text-center text-xs font-bold text-emerald-950 bg-emerald-400 rounded-lg"
                >
                  {t('getStarted')}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </header>
  );
};

