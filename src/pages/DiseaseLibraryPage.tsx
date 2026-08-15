import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { DiseaseDetail } from '../types';
import { LeafHealthBadge } from '../components/LeafHealthBadge';
import { useLanguage } from '../i18n/LanguageContext';
import {
  BookOpen,
  Search,
  CheckCircle2,
  HeartPulse,
  ShieldCheck,
  Loader2,
  X
} from 'lucide-react';

interface DiseaseLibraryPageProps {
  onNavigate: (tab: string) => void;
}

export const DiseaseLibraryPage: React.FC<DiseaseLibraryPageProps> = ({ onNavigate }) => {
  const { t, tPlant, tDisease } = useLanguage();
  const [diseases, setDiseases] = useState<DiseaseDetail[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlant, setSelectedPlant] = useState('ALL');
  const [selectedDetail, setSelectedDetail] = useState<DiseaseDetail | null>(null);

  useEffect(() => {
    api
      .getDiseases()
      .then((data) => {
        setDiseases(data);
      })
      .catch((err) => {
        console.error('Failed to load diseases:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  const availablePlants = Array.from(new Set(diseases.map((d) => d.plant)));

  const filteredDiseases = diseases.filter((d) => {
    const matchesPlant = selectedPlant === 'ALL' || d.plant === selectedPlant;
    const matchesSearch =
      d.disease.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.plant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tPlant(d.plant).toLowerCase().includes(searchQuery.toLowerCase()) ||
      tDisease(d.disease).toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.symptoms.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesPlant && matchesSearch;
  });

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4">
      {/* Title */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-semibold">
          <BookOpen className="w-3.5 h-3.5" /> Agronomic Knowledge Base
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {t('diseaseLibrary')}
        </h1>
        <p className="text-slate-600 text-sm font-medium">
          Browse trained plant disease classes, visual symptoms, organic remedies, and recommended chemical fungicides.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-8 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diseases, crops, or symptoms (e.g. target spots, late blight)..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="lg:col-span-4">
            <select
              value={selectedPlant}
              onChange={(e) => setSelectedPlant(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Plant Crops ({diseases.length} classes)</option>
              {availablePlants.map((plant) => (
                <option key={plant} value={plant}>
                  {tPlant(plant)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Disease Cards */}
      {loading ? (
        <div className="p-16 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
          <p className="text-xs text-slate-500 font-medium">Loading agronomic disease database...</p>
        </div>
      ) : filteredDiseases.length === 0 ? (
        <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center text-xs text-slate-500 font-medium">
          No plant diseases found matching your search term.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDiseases.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedDetail(item)}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all p-5 space-y-4 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-md">
                    {tPlant(item.plant)}
                  </span>
                  <LeafHealthBadge isHealthy={item.isHealthy} severity={item.severity} size="sm" />
                </div>

                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {tDisease(item.disease)}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>View Remediation Steps</span>
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Disease Detail Modal */}
      {selectedDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  {tPlant(selectedDetail.plant)}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {tDisease(selectedDetail.disease)}
                </h2>
              </div>
              <button
                onClick={() => setSelectedDetail(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {selectedDetail.description}
            </p>

            {/* Symptoms */}
            {selectedDetail.symptoms && selectedDetail.symptoms.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <HeartPulse className="w-4 h-4 text-rose-600" /> Key Symptoms
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                  {selectedDetail.symptoms.map((sym, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5"></span>
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Treatment */}
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Recommended Treatment
              </h4>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2 text-xs text-emerald-950 font-medium">
                {selectedDetail.treatment.map((tr, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="font-bold text-emerald-700">{i + 1}.</span>
                    <span>{tr}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prevention */}
            {selectedDetail.prevention && selectedDetail.prevention.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600" /> Prevention Protocol
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                  {selectedDetail.prevention.map((prev, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5"></span>
                      <span>{prev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedDetail(null)}
                className="px-5 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
