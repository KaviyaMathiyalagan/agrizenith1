import React from 'react';
import { Leaf, Cpu, ShieldAlert, Award, Github } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-white font-bold text-base tracking-tight">
                AgriVision <span className="text-emerald-400">AI</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Academic & Industrial Plant Disease Detection Platform leveraging Convolutional Neural Networks (CNN) for fast leaf diagnosis and targeted agronomic treatments.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 p-2 rounded-lg border border-emerald-800/50">
              <Cpu className="w-4 h-4 shrink-0" />
              <span>CNN Input: 224x224 RGB Leaf Tensors</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-slate-200 font-semibold mb-3 text-xs uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('landing')} className="hover:text-emerald-400 transition-colors">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('upload')} className="hover:text-emerald-400 transition-colors">
                  Upload & Predict Leaf
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('diseases')} className="hover:text-emerald-400 transition-colors">
                  Disease Knowledge Base
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('model-docs')} className="hover:text-emerald-400 transition-colors">
                  CNN Model Specs & Integration
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-slate-200 font-semibold mb-3 text-xs uppercase tracking-wider">
              System Architecture
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                CNN Feature Extraction Pipeline
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Keras .h5 / Multimodal Vision Model
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Express & JWT Security Middleware
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Persistent Database & History
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-slate-200 font-semibold mb-3 text-xs uppercase tracking-wider">
              Academic Project Notice
            </h4>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                <Award className="w-4 h-4 shrink-0" />
                Final Year Engineering Project
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Designed for agricultural demonstration, crop health monitoring, and AI/ML model deployment verification.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} AgriVision AI — Plant Disease Prediction Web Application. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer" onClick={() => onNavigate('model-docs')}>
              Model Docs
            </span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer" onClick={() => onNavigate('diseases')}>
              Treatment Database
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
