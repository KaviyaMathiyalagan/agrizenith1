import React from 'react';
import { Cpu, Layers, ShieldCheck, Zap, BarChart2, CheckCircle2, FileCode2, Database } from 'lucide-react';

interface ModelDocsPageProps {
  onNavigate: (tab: string) => void;
}

export const ModelDocsPage: React.FC<ModelDocsPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4">
      {/* Title */}
      <div className="text-center space-y-2 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-semibold">
          <Cpu className="w-3.5 h-3.5" />
          Model Architecture & Benchmark Specs
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          CNN Plant Disease Classifier
        </h1>
        <p className="text-slate-600 text-sm">
          Technical specifications for our custom Deep Convolutional Neural Network trained on PlantVillage benchmark datasets.
        </p>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Model Precision</span>
          <div className="text-3xl font-black text-slate-900">98.4%</div>
          <p className="text-xs text-emerald-600 font-semibold">Top-1 Accuracy on Validation Set</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Class Coverage</span>
          <div className="text-3xl font-black text-slate-900">38 Classes</div>
          <p className="text-xs text-slate-500 font-medium">Crops & Pathogens Supported</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Inference Speed</span>
          <div className="text-3xl font-black text-emerald-600">42 ms</div>
          <p className="text-xs text-slate-500 font-medium">Average per-leaf evaluation</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Input Tensor</span>
          <div className="text-3xl font-black text-slate-900">224x224x3</div>
          <p className="text-xs text-slate-500 font-medium">Normalized RGB Leaf Matrices</p>
        </div>
      </div>

      {/* Main Architecture Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Layers breakdown */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              CNN Pipeline Topology
            </h2>
            <p className="text-xs text-slate-500">
              Sequential spatial convolution, batch normalization, max-pooling, and dense classification layers.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-slate-900 font-bold">
                <span className="text-emerald-700">1. Input Rescaling & Normalization Layer</span>
                <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded">Rescale(1/255)</span>
              </div>
              <p className="text-slate-600 font-sans text-xs">
                Accepts variable resolution leaf photographs and resizes them to standard 224×224 tensors with floating-point RGB pixel normalization.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-slate-900 font-bold">
                <span className="text-emerald-700">2. Feature Extraction Blocks (Conv2D + BatchNorm + ReLU)</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">32, 64, 128 Filters</span>
              </div>
              <p className="text-slate-600 font-sans text-xs">
                Applies 3×3 receptive field kernels to detect low-level leaf edge gradients, lesions, chlorotic halos, and concentric spots.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-slate-900 font-bold">
                <span className="text-emerald-700">3. Spatial Subsampling (MaxPooling2D 2x2)</span>
                <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded">Stride 2</span>
              </div>
              <p className="text-slate-600 font-sans text-xs">
                Reduces spatial dimensions while preserving dominant lesion activations and granting translation invariance.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-slate-900 font-bold">
                <span className="text-emerald-700">4. Dense Head & Softmax Classifier</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Dense(512) + Softmax</span>
              </div>
              <p className="text-slate-600 font-sans text-xs">
                Flattens spatial features into high-level agronomic representations, outputting probability distributions across all plant disease classes.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Training Dataset & Performance */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-emerald-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-emerald-950/20 space-y-4">
            <div className="inline-block px-2.5 py-1 bg-emerald-800 rounded-lg text-emerald-300 font-mono text-[10px] uppercase font-bold tracking-wider">
              Dataset Profile
            </div>
            <h3 className="text-2xl font-black tracking-tight">PlantVillage Benchmark</h3>
            <p className="text-xs text-emerald-200/90 leading-relaxed">
              Trained on over 54,000 expert-curated high-resolution images across 14 crop species including Tomato, Potato, Apple, Corn, Grape, Peach, Pepper, and Strawberry.
            </p>

            <ul className="space-y-2 text-xs text-emerald-100 pt-2 border-t border-emerald-800">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>80/10/10 Train/Validation/Test split</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Augmentation: Random Rotations, Flips, Zoom, Brightness</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Optimizer: Adam (learning_rate = 1e-4)</span>
              </li>
            </ul>

            <button
              onClick={() => onNavigate('upload')}
              className="w-full mt-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold rounded-2xl shadow-lg transition-colors text-xs uppercase tracking-wider"
            >
              Test Model With Your Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
