import React, { useState, useEffect } from 'react';
import { PredictResponse, PredictionRecord } from '../types';
import { api } from '../services/api';
import { ConfidenceMeter } from '../components/ConfidenceMeter';
import { LeafHealthBadge } from '../components/LeafHealthBadge';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CheckCircle2,
  AlertTriangle,
  Upload,
  History,
  LayoutDashboard,
  Printer,
  ShieldCheck,
  HeartPulse,
  Loader2,
  Sparkles
} from 'lucide-react';

interface PredictionResultPageProps {
  predictionData?: PredictResponse | null;
  predictionId?: string | null;
  onNavigate: (tab: string, params?: { predictionId?: string }) => void;
}

export const PredictionResultPage: React.FC<PredictionResultPageProps> = ({
  predictionData: initialData,
  predictionId,
  onNavigate
}) => {
  const { t, tPlant, tDisease } = useLanguage();
  const [data, setData] = useState<PredictResponse | PredictionRecord | null>(initialData || null);
  const [loading, setLoading] = useState<boolean>(!initialData && !!predictionId);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialData && predictionId) {
      setLoading(true);
      api
        .getPredictionById(predictionId)
        .then((record) => {
          setData(record);
        })
        .catch((err) => {
          setError('Failed to retrieve prediction record.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [initialData, predictionId]);

  if (loading) {
    return (
      <div className="py-20 text-center space-y-4">
        <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mx-auto" />
        <p className="text-sm font-medium text-slate-600">Retrieving disease prediction record...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-4 shadow-lg">
        <AlertTriangle className="w-12 h-12 text-amber-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Result Not Found</h2>
        <p className="text-sm text-slate-600">
          {error || 'No prediction result data is currently available.'}
        </p>
        <button
          onClick={() => onNavigate('upload')}
          className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-sm"
        >
          {t('uploadInput')}
        </button>
      </div>
    );
  }

  const isHealthy = data.isHealthy;
  const rawPlantName = 'plant' in data ? data.plant : data.plantName;
  const rawDiseaseName = 'disease' in data ? data.disease : data.diseaseName;

  const translatedPlantName = tPlant(rawPlantName);
  const translatedDiseaseName = tDisease(rawDiseaseName);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8 px-4 print:p-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-4 print:hidden">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" /> CNN Diagnostic Result
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t('predictionResultTitle')}
          </h1>
        </div>

        {/* Action buttons header */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate('upload')}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" /> {t('uploadInput')}
          </button>
          <button
            onClick={() => onNavigate('history')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5" /> {t('history')}
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> {t('printReport')}
          </button>
        </div>
      </div>

      {/* Low Confidence Warning Alert */}
      {data.confidence < 0.70 && (
        <div className="p-4 bg-amber-50 rounded-2xl border-2 border-amber-300 text-amber-900 text-sm flex items-start gap-3 shadow-sm">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-amber-950">Low Model Confidence Alert ({Math.round(data.confidence * 100)}%)</h4>
            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              Prediction confidence is below the 70% threshold. Please upload or capture a clearer, well-lit photograph of the plant leaf.
            </p>
          </div>
        </div>
      )}

      {/* Primary Result Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Leaf Image & Confidence Meter */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-3 space-y-3">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-square flex items-center justify-center">
              <img
                src={data.imageUrl}
                alt={translatedDiseaseName}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <LeafHealthBadge isHealthy={isHealthy} severity={data.severity} size="md" />
              </div>
            </div>

            <div className="px-2 pt-1">
              <ConfidenceMeter confidence={data.confidence} threshold={0.70} />
            </div>
          </div>

          <div className="p-4 bg-emerald-950 text-white rounded-2xl border border-emerald-800 space-y-2 text-xs">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span>Model Classifier Details</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-slate-300">
              {t('plantName')}: <strong className="text-white">{translatedPlantName}</strong>
            </p>
            <p className="text-slate-300">
              {t('diseaseName')}: <strong className="text-emerald-300">{translatedDiseaseName}</strong>
            </p>
            <p className="text-slate-400 text-[11px] pt-1 font-mono">
              Timestamp: {new Date(data.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Right Column: Disease Information, Symptoms, Treatments & Prevention */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {t('plantName')}: <span className="text-emerald-700 font-bold">{translatedPlantName}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {translatedDiseaseName}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed pt-1 font-medium">
                {data.description}
              </p>
            </div>

            {/* Symptoms Section */}
            {data.symptoms && data.symptoms.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <HeartPulse className="w-5 h-5 text-rose-600" />
                  {t('symptoms')}:
                </h3>
                <ul className="space-y-2">
                  {data.symptoms.map((symptom, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2"></span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Treatment / Recommendations Section */}
            <div className="space-y-3 pt-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                {t('recommendedTreatment')}:
              </h3>
              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-2.5">
                {data.treatment.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-emerald-950 font-medium">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prevention Tips */}
            {data.prevention && data.prevention.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-teal-600" />
                  {t('preventionMethods')}:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 font-medium">
                  {data.prevention.map((prev, idx) => (
                    <li key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5"></span>
                      <span>{prev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Footer Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 print:hidden">
            <button
              onClick={() => onNavigate('dashboard')}
              className="text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" /> {t('dashboard')}
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('history')}
                className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold rounded-xl border border-slate-300 text-xs transition-colors cursor-pointer"
              >
                {t('history')}
              </button>
              <button
                onClick={() => onNavigate('upload')}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> {t('uploadInput')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
