import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, Check, AlertCircle, SwitchCamera, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface CameraProps {
  onCapture: (file: File) => void;
  onCancel?: () => void;
}

export const CameraComponent: React.FC<CameraProps> = ({ onCapture, onCancel }) => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingCamera, setLoadingCamera] = useState(true);

  const startCamera = async (mode: 'environment' | 'user') => {
    setLoadingCamera(true);
    setError(null);

    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser or requires HTTPS.');
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Camera permission denied. Please allow camera access in your browser settings.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setError('No camera device found on your device.');
      } else {
        setError(err.message || 'Unable to access camera.');
      }
    } finally {
      setLoadingCamera(false);
    }
  };

  useEffect(() => {
    startCamera(facingMode);

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  const switchFacingMode = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
  };

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          setCapturedUrl(url);
          setCapturedBlob(blob);
        }
      },
      'image/jpeg',
      0.92
    );
  };

  const handleRetake = () => {
    if (capturedUrl) {
      URL.revokeObjectURL(capturedUrl);
    }
    setCapturedUrl(null);
    setCapturedBlob(null);
  };

  const handleConfirm = () => {
    if (!capturedBlob) return;
    const file = new File([capturedBlob], `camera-leaf-${Date.now()}.jpg`, {
      type: 'image/jpeg'
    });
    onCapture(file);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-4 sm:p-6 text-white space-y-4 max-w-2xl mx-auto shadow-2xl border border-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-sm sm:text-base text-white">{t('cameraCaptureTitle')}</h3>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Hidden Canvas for Frame Capture */}
      <canvas ref={canvasRef} className="hidden" />

      {error ? (
        <div className="p-6 bg-rose-950/80 border border-rose-800 rounded-2xl text-rose-200 text-xs space-y-3 text-center">
          <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
          <p className="font-semibold text-sm">{error}</p>
          <p className="text-slate-400 text-[11px]">
            Make sure your device has a camera attached and permissions are enabled.
          </p>
          <button
            onClick={() => startCamera(facingMode)}
            className="px-4 py-2 bg-rose-700 hover:bg-rose-600 text-white rounded-xl font-bold text-xs cursor-pointer"
          >
            Retry Camera Access
          </button>
        </div>
      ) : capturedUrl ? (
        /* Captured Photo Preview */
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border border-slate-800">
            <img src={capturedUrl} alt="Captured leaf" className="w-full h-full object-contain" />
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handleRetake}
              className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              {t('retakePhoto')}
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
            >
              <Check className="w-4 h-4" />
              {t('analyzeCapturedPhoto')}
            </button>
          </div>
        </div>
      ) : (
        /* Real-time Video Stream */
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border border-slate-800">
            {loadingCamera && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90 text-xs text-slate-400 font-mono">
                Starting camera feed...
              </div>
            )}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />

            {/* Target Reticle Overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-48 h-48 border-2 border-emerald-400/70 border-dashed rounded-2xl flex items-center justify-center">
                <div className="text-[10px] text-emerald-300 font-mono bg-slate-950/70 px-2 py-1 rounded">
                  Center Leaf Here
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={switchFacingMode}
              className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
              title="Switch camera"
            >
              <SwitchCamera className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">
                {facingMode === 'environment' ? 'Back Camera' : 'Front Camera'}
              </span>
            </button>

            <button
              onClick={handleCapture}
              disabled={loadingCamera}
              className="flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-950/50 cursor-pointer"
            >
              <Camera className="w-5 h-5" />
              {t('capturePhoto')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
