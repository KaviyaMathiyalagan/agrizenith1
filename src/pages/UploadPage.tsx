import React, { useState, useRef } from 'react';
import { api } from '../services/api';
import { firestoreService } from '../services/firestoreService';
import { PredictResponse } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { CameraComponent } from '../components/Camera';
import {
  Upload,
  Image as ImageIcon,
  X,
  AlertCircle,
  Loader2,
  Scan,
  Info,
  Camera,
  Cpu
} from 'lucide-react';

interface UploadPageProps {
  onNavigate: (tab: string, params?: { resultData?: PredictResponse; predictionId?: string }) => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [inputMode, setInputMode] = useState<'upload' | 'camera'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [progressStage, setProgressStage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File) => {
    setError(null);
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (!validTypes.includes(file.type.toLowerCase())) {
      setError('Unsupported file type. Please select a JPG, JPEG, PNG, or WEBP image.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image file size exceeds the 10 MB limit. Please upload a smaller image.');
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCameraCapture = (file: File) => {
    handleFileChange(file);
    setInputMode('upload'); // Switch back to preview/predict state
  };

  const handlePredict = async () => {
    if (!selectedFile) {
      setError('Please select or capture a plant leaf image first.');
      return;
    }

    setLoading(true);
    setError(null);

    // Multi-stage progress indicators
    const stages = [
      'Validating image resolution & formatting...',
      'Preprocessing image to (224, 224, 3) tensor...',
      'Extracting spatial leaf features via Convolutional layers...',
      'Calculating CNN class probabilities...',
      'Retrieving agronomic treatment guidance...'
    ];

    let currentStageIndex = 0;
    setProgressStage(stages[0]);

    const interval = setInterval(() => {
      currentStageIndex++;
      if (currentStageIndex < stages.length) {
        setProgressStage(stages[currentStageIndex]);
      }
    }, 600);

    try {
      const result = await api.predictImage(selectedFile, notes, inputMode === 'camera' ? 'CAMERA' : 'UPLOAD');
      clearInterval(interval);

      // Persist to Firestore for durable user history
      try {
        await firestoreService.savePrediction({
          id: result.predictionId,
          plantName: result.plant,
          diseaseName: result.disease,
          confidence: result.confidence,
          isHealthy: result.isHealthy,
          severity: result.severity,
          description: result.description,
          symptoms: result.symptoms,
          treatment: result.treatment,
          prevention: result.prevention,
          imageUrl: result.imageUrl,
          notes: notes,
          inputMethod: inputMode === 'camera' ? 'CAMERA' : 'UPLOAD'
        });
      } catch (fsErr) {
        console.warn('Firestore prediction sync notice:', fsErr);
      }

      onNavigate('result', { resultData: result, predictionId: result.predictionId });
    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || 'Model prediction failed. Please try again with a clearer leaf photo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8 px-4">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-semibold">
          <Cpu className="w-3.5 h-3.5" />
          CNN Inference Pipeline
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {t('predict')}
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto font-medium">
          {t('heroSubtext')}
        </p>
      </div>

      {/* Mode Selector Tabs (Upload vs Camera) */}
      <div className="flex items-center justify-center p-1.5 bg-slate-200/80 rounded-2xl max-w-sm mx-auto">
        <button
          onClick={() => setInputMode('upload')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            inputMode === 'upload'
              ? 'bg-white text-emerald-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Upload className="w-4 h-4 text-emerald-600" />
          {t('uploadInput')}
        </button>

        <button
          onClick={() => {
            setInputMode('camera');
            handleRemove();
          }}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            inputMode === 'camera'
              ? 'bg-white text-emerald-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Camera className="w-4 h-4 text-emerald-600" />
          {t('cameraInput')}
        </button>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-10 space-y-6">
        {error && (
          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold block">Upload / Prediction Notice</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        {inputMode === 'camera' ? (
          <CameraComponent onCapture={handleCameraCapture} />
        ) : !selectedFile ? (
          /* Dropzone */
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center cursor-pointer transition-all space-y-4 ${
              dragActive
                ? 'border-emerald-500 bg-emerald-50/60 scale-[1.01]'
                : 'border-slate-300 bg-slate-50/60 hover:bg-slate-100/60 hover:border-emerald-400'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={(e) => e.target.files && e.target.files[0] && handleFileChange(e.target.files[0])}
              className="hidden"
            />

            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-inner">
              <Upload className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <p className="text-base font-bold text-slate-800">
                Drag and drop your plant leaf image here
              </p>
              <p className="text-xs text-slate-500 font-medium">
                or <span className="text-emerald-700 font-bold underline">browse file</span> from your device
              </p>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-2 text-xs text-slate-400 font-mono">
              <span className="px-2.5 py-1 bg-white rounded-md border border-slate-200">JPG</span>
              <span className="px-2.5 py-1 bg-white rounded-md border border-slate-200">PNG</span>
              <span className="px-2.5 py-1 bg-white rounded-md border border-slate-200">WEBP</span>
              <span className="px-2.5 py-1 bg-white rounded-md border border-slate-200">Max 10 MB</span>
            </div>
          </div>
        ) : (
          /* Image Selected Preview Card */
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-md max-h-[400px] flex items-center justify-center">
              <img
                src={previewUrl!}
                alt="Selected plant leaf preview"
                className="max-h-[380px] w-auto object-contain"
              />

              <button
                type="button"
                onClick={handleRemove}
                disabled={loading}
                className="absolute top-4 right-4 p-2 bg-slate-900/80 hover:bg-rose-900/90 text-white rounded-full shadow-lg transition-colors cursor-pointer"
                title="Remove image"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* File metadata bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
              <div className="flex items-center gap-3">
                <ImageIcon className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-bold text-slate-900 truncate max-w-[220px]">
                    {selectedFile.name}
                  </div>
                  <div className="text-slate-500 font-medium">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRemove}
                disabled={loading}
                className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition-colors text-xs cursor-pointer"
              >
                Change Image
              </button>
            </div>

            {/* Optional Field Notes */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">
                Field Notes or Location (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Tomato row 4, greenhouse block B"
                disabled={loading}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>

            {/* Predict Button / Loading State */}
            {loading ? (
              <div className="p-6 bg-emerald-950 text-emerald-100 rounded-2xl border border-emerald-800 space-y-3 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto text-emerald-400" />
                <div className="font-bold text-base text-white">{progressStage}</div>
                <div className="text-xs text-emerald-300/80 font-mono">
                  {t('analyzingWithCnn')}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handlePredict}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-base cursor-pointer"
              >
                <Scan className="w-5 h-5" />
                {t('detectPlantDisease')}
              </button>
            )}
          </div>
        )}

        {/* Quality Guidelines */}
        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
            <Info className="w-4 h-4 text-emerald-600" />
            Tips for Maximum CNN Diagnostic Accuracy:
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 font-medium">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Ensure good natural lighting on the leaf surface.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Capture a clear, focused close-up of affected spots.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Avoid blurry, dark, or ultra-distant tree shots.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Single leaf against neutral background works best.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
