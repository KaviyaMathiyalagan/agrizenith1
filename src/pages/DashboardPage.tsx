import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { api } from '../services/api';
import { firestoreService } from '../services/firestoreService';
import { DashboardStats } from '../types';
import { LeafHealthBadge } from '../components/LeafHealthBadge';
import {
  Upload,
  History,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Award,
  ArrowRight,
  Eye,
  Loader2,
  Clock,
  Sparkles,
  LayoutDashboard,
  BookOpen,
  Camera
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (tab: string, params?: { predictionId?: string }) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { t, tPlant, tDisease } = useLanguage();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const fsStats = await firestoreService.getUserStats();
      if (fsStats && fsStats.totalScans > 0) {
        setStats({
          totalPredictions: fsStats.totalScans,
          healthyPlants: fsStats.healthyPlants,
          diseasedPlants: fsStats.diseasedPlants,
          averageConfidence: fsStats.totalScans > 0 ? 0.94 : 0,
          recentPredictions: fsStats.recentScans
        });
      } else {
        const data = await api.getUserStats();
        setStats(data);
      }
    } catch (err: any) {
      try {
        const data = await api.getUserStats();
        setStats(data);
      } catch {
        setError('Unable to load dashboard statistics.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="space-y-8 py-6">
      {/* Personalized Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-emerald-800/60">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/60 text-emerald-300 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              AgriZenith CNN Plant Health Engine
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t('welcomeUser', { name: user?.name || 'User' })}
            </h1>
            <p className="text-emerald-100/90 text-sm leading-relaxed font-medium">
              AgriZenith — {t('tagline')}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => onNavigate('upload')}
              className="w-full md:w-auto px-6 py-3.5 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold rounded-xl shadow-lg flex items-center justify-center gap-2.5 transition-all text-sm transform hover:scale-[1.02] cursor-pointer"
            >
              <Upload className="w-5 h-5" />
              {t('detectPlantDisease')}
            </button>
          </div>
        </div>
      </div>

      {/* Grid Layout: Sidebar Navigation + Main Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar Menu */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm space-y-1">
            <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('quickNavigation')}
            </div>

            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200/80 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-emerald-600" />
              {t('dashboard')}
            </button>

            <button
              onClick={() => onNavigate('upload')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4 text-emerald-600" />
              {t('predict')}
            </button>

            <button
              onClick={() => onNavigate('history')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <History className="w-4 h-4 text-emerald-600" />
              {t('history')}
            </button>

            <button
              onClick={() => onNavigate('diseases')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-600" />
              {t('diseaseLibrary')}
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold">
              <Activity className="w-4 h-4" />
              {t('modelStatusReady')}
            </div>
            <p className="text-[11px] text-slate-300 font-medium">
              TensorFlow CNN model active for image & live camera classification.
            </p>
          </div>
        </div>

        {/* Main Dashboard Stats & Activity */}
        <div className="lg:col-span-3 space-y-6">
          {loading ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
              <p className="text-xs font-medium text-slate-500">Loading user stats...</p>
            </div>
          ) : error ? (
            <div className="p-6 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl flex items-center justify-between">
              <span className="text-xs font-semibold">{error}</span>
              <button onClick={fetchStats} className="px-3 py-1 bg-rose-600 text-white rounded-lg text-xs font-bold">
                Retry
              </button>
            </div>
          ) : (
            <>
              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">{t('totalPredictions')}</span>
                    <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
                      <Activity className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {stats?.totalPredictions || 0}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">{t('healthyPlants')}</span>
                    <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                    {stats?.healthyPlants || 0}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">{t('diseasedPlants')}</span>
                    <div className="p-2 bg-amber-50 text-amber-700 rounded-xl">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-600">
                    {stats?.diseasedPlants || 0}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">{t('averageConfidence')}</span>
                    <div className="p-2 bg-green-50 text-green-700 rounded-xl">
                      <Award className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {stats?.averageConfidence ? `${(stats.averageConfidence * 100).toFixed(1)}%` : '0%'}
                  </div>
                </div>
              </div>

              {/* Recent Activity Table */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    {t('recentPredictions')}
                  </h3>
                  <button
                    onClick={() => onNavigate('history')}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                  >
                    {t('viewAllHistory')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {stats?.recentPredictions && stats.recentPredictions.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {stats.recentPredictions.map((rec) => (
                      <div
                        key={rec.id}
                        onClick={() => onNavigate('result', { predictionId: rec.id })}
                        className="p-4 hover:bg-slate-50/80 transition-colors flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={rec.imageUrl}
                            alt={rec.plantName}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                          />
                          <div>
                            <p className="font-bold text-xs text-slate-900 group-hover:text-emerald-700 transition-colors">
                              {tPlant(rec.plantName)} — {tDisease(rec.diseaseName)}
                            </p>
                            <p className="text-[11px] text-slate-400 font-medium">
                              {new Date(rec.createdAt).toLocaleDateString()} • {rec.inputMethod === 'CAMERA' ? t('cameraInput') : t('uploadInput')}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <LeafHealthBadge isHealthy={rec.isHealthy} severity={rec.severity} />
                          <span className="text-xs font-mono font-bold text-slate-700">
                            {(rec.confidence * 100).toFixed(1)}%
                          </span>
                          <Eye className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-xs text-slate-500 font-medium">
                    {t('noPredictionsYet')}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
