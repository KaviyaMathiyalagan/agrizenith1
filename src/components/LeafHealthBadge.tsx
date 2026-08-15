import React from 'react';
import { CheckCircle2, AlertCircle, Flame, HeartPulse } from 'lucide-react';

interface LeafHealthBadgeProps {
  isHealthy: boolean;
  severity?: 'Healthy' | 'Low' | 'Moderate' | 'High' | 'Severe';
  size?: 'sm' | 'md' | 'lg';
}

export const LeafHealthBadge: React.FC<LeafHealthBadgeProps> = ({
  isHealthy,
  severity = 'Healthy',
  size = 'md'
}) => {
  if (isHealthy) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 ${
          size === 'sm' ? 'px-2.5 py-0.5 text-xs' : size === 'lg' ? 'px-4 py-1.5 text-base' : 'px-3 py-1 text-sm'
        }`}
      >
        <CheckCircle2 className={`${size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} text-emerald-600`} />
        Healthy Leaf
      </span>
    );
  }

  const getSeverityStyle = () => {
    switch (severity) {
      case 'Low':
        return { bg: 'bg-yellow-100 text-yellow-800 border-yellow-300', icon: AlertCircle };
      case 'Moderate':
        return { bg: 'bg-amber-100 text-amber-800 border-amber-300', icon: AlertCircle };
      case 'High':
        return { bg: 'bg-orange-100 text-orange-800 border-orange-300', icon: Flame };
      case 'Severe':
        return { bg: 'bg-rose-100 text-rose-800 border-rose-300', icon: HeartPulse };
      default:
        return { bg: 'bg-rose-100 text-rose-800 border-rose-300', icon: AlertCircle };
    }
  };

  const style = getSeverityStyle();
  const Icon = style.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${style.bg} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : size === 'lg' ? 'px-4 py-1.5 text-base' : 'px-3 py-1 text-sm'
      }`}
    >
      <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
      {severity} Risk Disease
    </span>
  );
};
