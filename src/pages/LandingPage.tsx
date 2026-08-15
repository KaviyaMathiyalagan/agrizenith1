import React from 'react';
import { motion } from 'motion/react';
import {
  Scan,
  ArrowRight,
  Sparkles,
  Camera,
  Upload,
  BookOpen,
  Cpu,
  History,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Activity,
  Leaf
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

interface LandingPageProps {
  onNavigate: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 text-white p-8 sm:p-12 lg:p-16 border border-emerald-800/50 shadow-2xl">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-800/60 border border-emerald-600/50 text-emerald-300 text-xs font-mono uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            {t('heroBadge')}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            {t('heroTitlePrefix')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400">
              {t('heroTitleHighlight')}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-xl text-emerald-100/90 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            {t('heroSubtext')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => onNavigate(isAuthenticated ? 'upload' : 'login')}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-extrabold rounded-xl shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5 text-base cursor-pointer"
            >
              <Scan className="w-5 h-5" />
              {t('detectPlantDisease')}
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => onNavigate(isAuthenticated ? 'upload' : 'register')}
              className="w-full sm:w-auto px-6 py-4 bg-slate-800/80 hover:bg-slate-700/80 text-white font-bold rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-colors text-base cursor-pointer"
            >
              <Camera className="w-5 h-5 text-emerald-400" />
              {t('openCameraScan')}
            </button>
          </motion.div>

          {/* Quick Metrics Badge Bar */}
          <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-emerald-800/60 text-left">
            <div className="p-3 bg-emerald-900/40 rounded-xl border border-emerald-800/40">
              <div className="text-2xl font-bold text-emerald-300">20+</div>
              <div className="text-xs text-emerald-200/70 font-medium">Plant & Disease Classes</div>
            </div>
            <div className="p-3 bg-emerald-900/40 rounded-xl border border-emerald-800/40">
              <div className="text-2xl font-bold text-emerald-300">95%+</div>
              <div className="text-xs text-emerald-200/70 font-medium">CNN Model Accuracy</div>
            </div>
            <div className="p-3 bg-emerald-900/40 rounded-xl border border-emerald-800/40">
              <div className="text-2xl font-bold text-emerald-300">&lt; 2s</div>
              <div className="text-xs text-emerald-200/70 font-medium">Real-Time Inference</div>
            </div>
            <div className="p-3 bg-emerald-900/40 rounded-xl border border-emerald-800/40">
              <div className="text-2xl font-bold text-emerald-300">3 🌐</div>
              <div className="text-xs text-emerald-200/70 font-medium">English, Tamil, Hindi</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Workflow Section */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t('howItWorksTitle')}
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {t('howItWorksSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center mb-4">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-1">{t('howItWorksStep1Title')}</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{t('howItWorksStep1Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 font-bold flex items-center justify-center mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-1">{t('howItWorksStep2Title')}</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{t('howItWorksStep2Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 font-bold flex items-center justify-center mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-1">{t('howItWorksStep3Title')}</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{t('howItWorksStep3Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-1">{t('howItWorksStep4Title')}</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{t('howItWorksStep4Desc')}</p>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => onNavigate('diseases')}
            className="p-6 bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform shadow-lg"
          >
            <BookOpen className="w-8 h-8 text-emerald-400 mb-3" />
            <h3 className="font-bold text-lg mb-1">{t('diseaseLibrary')}</h3>
            <p className="text-xs text-emerald-200/80 font-medium">
              Explore plant diseases, symptoms, treatment guides, and fungicides.
            </p>
          </div>

          <div
            onClick={() => onNavigate('model-docs')}
            className="p-6 bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform shadow-lg"
          >
            <Cpu className="w-8 h-8 text-teal-400 mb-3" />
            <h3 className="font-bold text-lg mb-1">{t('modelDocs')}</h3>
            <p className="text-xs text-slate-300 font-medium">
              Inspect our TensorFlow/Keras Convolutional Neural Network architecture.
            </p>
          </div>

          <div
            onClick={() => onNavigate(isAuthenticated ? 'history' : 'login')}
            className="p-6 bg-gradient-to-br from-teal-900 to-emerald-900 text-white rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform shadow-lg"
          >
            <History className="w-8 h-8 text-emerald-300 mb-3" />
            <h3 className="font-bold text-lg mb-1">{t('history')}</h3>
            <p className="text-xs text-emerald-100/80 font-medium">
              Access your past crop health diagnostics, timestamps, and input logs.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-widest font-mono">
            AgriZenith Workflow
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            How It Works
          </h3>
          <p className="text-slate-600 text-sm">
            From raw leaf image capture to complete treatment and prevention in 4 easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm">
              1
            </div>
            <h4 className="text-base font-bold text-slate-900">1. Upload or Capture</h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Provide a leaf image using your device file upload or live camera capture.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 font-bold flex items-center justify-center text-sm">
              2
            </div>
            <h4 className="text-base font-bold text-slate-900">2. AI Analysis</h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Our CNN model analyzes spatial visual features of the leaf in real-time.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 text-green-800 font-bold flex items-center justify-center text-sm">
              3
            </div>
            <h4 className="text-base font-bold text-slate-900">3. Get Prediction</h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              View the detected plant species, disease classification, and confidence level.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm">
              4
            </div>
            <h4 className="text-base font-bold text-slate-900">4. Get Treatment</h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Receive tailored treatment and long-term prevention recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="bg-slate-50 py-16 rounded-3xl border border-slate-200/80 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-widest font-mono">
              Features
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Complete Plant Protection Suite
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">AI Disease Detection</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Convolutional Neural Network model classifies leaves with spatial feature analysis.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Camera-Based Detection</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Directly open mobile or laptop camera to photograph leaves in field conditions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                <Upload className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Image Upload</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Upload JPG, JPEG, PNG, or WEBP leaf photos up to 10MB directly from device storage.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Confidence Analysis</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Visual probability progress meters with automated low-confidence warnings below 70%.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Treatment Recommendations</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Get symptom breakdowns, organic controls, fungicides, and prevention guidelines.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                <History className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Prediction History</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Save every diagnostic result to your personal history tagged with input method (Camera/Upload).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 pt-12 pb-6 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-slate-900">AgriZenith</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Detect. Diagnose. Protect. Smart Plant Health Detection powered by AI and CNN Computer Vision.
            </p>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 text-sm mb-3">Navigation</h5>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('landing')} className="hover:text-emerald-700">Home</button></li>
              <li><button onClick={() => onNavigate('diseases')} className="hover:text-emerald-700">Disease Library</button></li>
              <li><button onClick={() => onNavigate('model-docs')} className="hover:text-emerald-700">CNN Model Specs</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 text-sm mb-3">Account</h5>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('login')} className="hover:text-emerald-700">Login</button></li>
              <li><button onClick={() => onNavigate('register')} className="hover:text-emerald-700">Get Started / Register</button></li>
              <li><button onClick={() => onNavigate('dashboard')} className="hover:text-emerald-700">User Dashboard</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 text-sm mb-3">System Info</h5>
            <p className="leading-relaxed">
              Built with React, TypeScript, Express, and Keras CNN model architecture. Supported file formats: JPG, PNG, WEBP (Max 10MB).
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} AgriZenith. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

