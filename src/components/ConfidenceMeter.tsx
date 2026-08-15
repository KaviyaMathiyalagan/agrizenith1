import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface ConfidenceMeterProps {
  confidence: number; // 0 to 1
  threshold?: number; // e.g. 0.70
}

export const ConfidenceMeter: React.FC<ConfidenceMeterProps> = ({ confidence, threshold = 0.70 }) => {
  const percentage = Math.round(confidence * 100);
  const isLowConfidence = confidence < threshold;

  let colorClass = 'bg-emerald-500';
  let textClass = 'text-emerald-700 dark:text-emerald-400';
  let borderClass = 'border-emerald-200 bg-emerald-50/50';

  if (isLowConfidence) {
    colorClass = 'bg-amber-500';
    textClass = 'text-amber-700 dark:text-amber-400';
    borderClass = 'border-amber-200 bg-amber-50/50';
  } else if (percentage >= 90) {
    colorClass = 'bg-teal-600';
    textClass = 'text-teal-800 dark:text-teal-300';
    borderClass = 'border-teal-200 bg-teal-50/50';
  }

  return (
    <div className={`p-4 rounded-xl border ${borderClass} space-y-2`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isLowConfidence ? (
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          )}
          <span className="text-sm font-semibold text-slate-800">
            CNN Prediction Confidence
          </span>
        </div>
        <span className={`text-lg font-bold ${textClass}`}>
          {percentage}%
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full bg-slate-200/80 rounded-full h-3 overflow-hidden p-0.5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${colorClass}`}
        />
      </div>

      <div className="flex justify-between text-xs text-slate-500 pt-1">
        <span>0%</span>
        <span>Threshold: {Math.round(threshold * 100)}%</span>
        <span>100%</span>
      </div>
    </div>
  );
};
