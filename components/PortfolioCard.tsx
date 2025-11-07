import React from 'react';
import { cn } from './ui/utils';
import { Chip } from './Chip';

interface PortfolioCardProps {
  image: string;
  title: string;
  description?: string;
  tags?: string[];
  onClick?: () => void;
  ratio?: '16:9' | '4:3' | '1:1';
  className?: string;
}

export function PortfolioCard({ 
  image, 
  title, 
  description, 
  tags = [], 
  onClick,
  ratio = '4:3',
  className 
}: PortfolioCardProps) {
  const ratioClasses = {
    '16:9': 'aspect-[16/9]',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square'
  };
  
  return (
    <div
      onClick={onClick}
      className={cn(
        'group bg-white rounded-[var(--radius-card)] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500',
        'hover:-translate-y-2 border border-[var(--border)] hover:border-[var(--primary)]/30',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className={cn('w-full overflow-hidden bg-gradient-to-br from-[var(--primary)]/5 to-[var(--primary)]/10 relative', ratioClasses[ratio])}>
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      <div className="p-8 space-y-4">
        <h3 className="text-h3 group-hover:gradient-text transition-all">{title}</h3>
        {description && (
          <p className="text-body text-[var(--muted)] leading-relaxed">{description}</p>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag, index) => (
              <Chip key={index}>{tag}</Chip>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}