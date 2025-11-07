import React from 'react';
import { cn } from './ui/utils';
import { Chip } from './Chip';

interface GalleryItemProps {
  image: string;
  title: string;
  category: string;
  onClick?: () => void;
  className?: string;
}

export function GalleryItem({ image, title, category, onClick, className }: GalleryItemProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-[var(--radius-card)] shadow-md hover:shadow-lg transition-smooth',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--muted)]/10">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-slow"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
          <h4 className="text-white">{title}</h4>
          <Chip className="bg-white/20 text-white backdrop-blur-sm">{category}</Chip>
        </div>
      </div>
    </div>
  );
}
