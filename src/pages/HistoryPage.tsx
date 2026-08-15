import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { firestoreService } from '../services/firestoreService';
import { PredictionRecord } from '../types';
import { LeafHealthBadge } from '../components/LeafHealthBadge';
import { useLanguage } from '../i18n/LanguageContext';
import {
  History as HistoryIcon,
  Search,
  Filter,
  Eye,
  Trash2,
  Clock,
  Loader2,
  AlertCircle,
  X,
  Upload,
  ArrowUpDown
} from 'lucide-react';

interface HistoryPageProps {
  onNavigate: (tab: string, params?: { predictionId?: string }) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onNavigate }) => {
  const { t, tPlant, tDisease } = useLanguage();
  const [predictions, setPredictions] = useState<PredictionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlantFilter, setSelectedPlantFilter] = useState('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('ALL');
  const [sortOrder, setSortOrder] = useState<'NEWEST' | 'OLDEST'>('NEWEST');

  // Delete modal state
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Detail Modal state
  const [selectedRecord, setSelectedRecord] = useState<PredictionRecord | null>(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const fsData = await firestoreService.getUserPredictions();
      if (fsData && fsData.length > 0) {
        setPredictions(fsData);
      } else {
        const data = await api.getPredictions();
        setPredictions(data);
      }
    } catch (err: any) {
      try {
        const data = await api.getPredictions();
        setPredictions(data);
      } catch {
        setError('Failed to retrieve your prediction history.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async (id: string) => {
    setDeleteLoading(true);
    try {
      await firestoreService.deletePrediction(id).catch(() => {});
      await api.deletePrediction(id).catch(() => {});
      setPredictions((prev) => prev.filter((p) => p.id !== id));
      if (selectedRecord?.id === id) setSelectedRecord(null);
      setDeletingId(null);
    } catch (err) {
      alert('Failed to delete prediction record.');
    } finally {
      setDeleteLoading(false);
    }
  };

  // Filter & Search Logic
  const availablePlants = Array.from(new Set(predictions.map((p) => p.plantName)));

  const filteredPredictions = predictions
    .filter((p) => {
      const matchesSearch =
        p.diseaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.plantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tPlant(p.plantName).toLowerCase().includes(searchQuery.toLowerCase()) ||
        tDisease(p.diseaseName).toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.notes && p.notes.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesPlant =
        selectedPlantFilter === 'ALL' || p.plantName === selectedPlantFilter;

      const matchesStatus =
        selectedStatusFilter === 'ALL' ||
        (selectedStatusFilter === 'HEALTHY' && p.isHealthy) ||
        (selectedStatusFilter === 'DISEASED' && !p.isHealthy);

      return matchesSearch && matchesPlant && matchesStatus;
    })
    .sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortOrder === 'NEWEST' ? timeB - timeA : timeA - timeB;
    });

  return (
    <div className="max-w-6xl mx-auto py-8 space-y-8 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-1">
            <HistoryIcon className="w-3.5 h-3.5" /> Diagnostic Logs
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('history')}
          </h1>
        </div>

        <button
          onClick={() => onNavigate('upload')}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          {t('detectPlantDisease')}
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by plant or disease name..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Plant Filter */}
          <div className="sm:col-span-3">
            <select
              value={selectedPlantFilter}
              onChange={(e) => setSelectedPlantFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Plants</option>
              {availablePlants.map((plant) => (
                <option key={plant} value={plant}>
                  {tPlant(plant)}
                </option>
              ))}
            </select>
          </div>

          {/* Health Status Filter */}
          <div className="sm:col-span-2">
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="HEALTHY">{t('healthyPlants')}</option>
              <option value="DISEASED">{t('diseasedPlants')}</option>
            </select>
          </div>

          {/* Sort Order */}
          <div className="sm:col-span-2">
            <button
              onClick={() => setSortOrder(sortOrder === 'NEWEST' ? 'OLDEST' : 'NEWEST')}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              {sortOrder === 'NEWEST' ? 'Newest First' : 'Oldest First'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="p-16 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
          <p className="text-xs text-slate-500 font-medium">Loading prediction history logs...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={fetchHistory}
            className="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-lg"
          >
            Retry
          </button>
        </div>
      ) : filteredPredictions.length === 0 ? (
        <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center space-y-4">
          <HistoryIcon className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-base text-slate-800">{t('noPredictionsYet')}</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
            No diagnostic records found matching your active filter criteria.
          </p>
          <button
            onClick={() => onNavigate('upload')}
            className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-sm cursor-pointer"
          >
            {t('detectPlantDisease')}
          </button>
        </div>
      ) : (
        /* Predictions Table Grid */
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="divide-y divide-slate-100">
            {filteredPredictions.map((rec) => (
              <div
                key={rec.id}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={rec.imageUrl}
                    alt={rec.diseaseName}
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {tPlant(rec.plantName)} — {tDisease(rec.diseaseName)}
                      </h4>
                      <LeafHealthBadge isHealthy={rec.isHealthy} severity={rec.severity} size="sm" />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {new Date(rec.createdAt).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span className="font-mono text-slate-700 font-bold">
                        {(rec.confidence * 100).toFixed(1)}% Confidence
                      </span>
                      {rec.inputMethod && (
                        <>
                          <span>•</span>
                          <span className="text-slate-600 font-medium">
                            {rec.inputMethod === 'CAMERA' ? t('cameraInput') : t('uploadInput')}
                          </span>
                        </>
                      )}
                    </div>

                    {rec.notes && (
                      <p className="text-[11px] text-slate-500 italic">
                        Note: "{rec.notes}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => onNavigate('result', { predictionId: rec.id })}
                    className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {t('predictionResultTitle')}
                  </button>

                  <button
                    onClick={() => setDeletingId(rec.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-slate-900">Delete Diagnostic Record?</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                This action will permanently remove this leaf disease prediction record from your account history log.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setDeletingId(null)}
                disabled={deleteLoading}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deletingId)}
                disabled={deleteLoading}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5"
              >
                {deleteLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
