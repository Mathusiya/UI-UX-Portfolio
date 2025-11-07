import React from 'react';
import { cn } from './ui/utils';

interface MetricProps {
  value: string;
  label: string;
  className?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

export function Metric({ value, label, className, icon: Icon }: MetricProps) {
  return (
    <div className={cn('text-center space-y-3 group', className)}>
      {Icon && (
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl gradient-primary shadow-lg group-hover:shadow-glow transition-all group-hover:scale-110 mb-2">
          <Icon size={24} className="text-white" />
        </div>
      )}
      <div className="text-h1 gradient-text group-hover:scale-110 transition-transform">{value}</div>
      <div className="text-body text-[var(--muted)]">{label}</div>
    </div>
  );
}