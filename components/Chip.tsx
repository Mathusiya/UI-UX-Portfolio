import React from 'react';
import { cn } from './ui/utils';

interface ChipProps {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ children, selected = false, onClick, className }: ChipProps) {
  return (
    <span
      onClick={onClick}
      className={cn(
        'inline-flex items-center px-4 py-2 rounded-[var(--radius-chip)] text-caption transition-all duration-300',
        selected 
          ? 'gradient-primary text-white shadow-md shadow-[var(--primary)]/30 scale-105' 
          : 'bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--primary)]/10 hover:text-[var(--primary)] hover:border-[var(--primary)]/20 border border-transparent',
        onClick && 'cursor-pointer hover:scale-105',
        className
      )}
    >
      {children}
    </span>
  );
}