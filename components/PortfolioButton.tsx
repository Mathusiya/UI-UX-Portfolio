import React from 'react';
import { cn } from './ui/utils';

interface PortfolioButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'link';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  children: React.ReactNode;
}

export const PortfolioButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, PortfolioButtonProps>(({ 
  variant = 'primary', 
  size = 'md', 
  href,
  className,
  children,
  ...props 
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden group';
  
  const variantStyles = {
    primary: 'gradient-primary text-white hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0 shadow-lg',
    secondary: 'bg-white text-[var(--text)] hover:bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--primary)] shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0',
    link: 'text-[var(--primary)] hover:gradient-text relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[var(--primary)] after:transition-all hover:after:w-full'
  };
  
  const sizeStyles = {
    sm: 'px-5 py-2.5 gap-2',
    md: 'px-8 py-4 gap-2.5',
    lg: 'px-10 py-5 gap-3'
  };
  
  const radiusStyles = {
    primary: 'rounded-[var(--radius-cta)]',
    secondary: 'rounded-[var(--radius-cta)]',
    link: 'rounded-none'
  };
  
  const combinedClassName = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    radiusStyles[variant],
    className
  );
  
  if (href) {
    return (
      <a 
        href={href} 
        className={combinedClassName}
        target={href.startsWith('http') && !href.includes('example.com') ? '_blank' : undefined}
        rel={href.startsWith('http') && !href.includes('example.com') ? 'noopener noreferrer' : undefined}
        ref={ref as React.Ref<HTMLAnchorElement>}
      >
        {variant === 'primary' && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
        )}
        {children}
      </a>
    );
  }
  
  return (
    <button className={combinedClassName} {...props} ref={ref as React.Ref<HTMLButtonElement>}>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
      )}
      {children}
    </button>
  );
});

PortfolioButton.displayName = 'PortfolioButton';