import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from './ui/utils';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, section?: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'Work', page: 'home', section: 'work' },
    { label: 'Landing Pages', page: 'landing-pages' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Contact', page: 'home', section: 'contact' }
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    onNavigate(item.page, item.section);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-smooth',
        isScrolled ? 'glass shadow-xl' : 'bg-transparent'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="text-h3 gradient-text hover:scale-110 transition-smooth"
          >
            MY
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                className={cn(
                  'text-body hover:text-[var(--primary)] transition-smooth relative group',
                  currentPage === item.page && !item.section && 'text-[var(--primary)]'
                )}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--primary)] transition-all group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-[var(--surface)] rounded-xl transition-smooth"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--border)] glass">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className={cn(
                    'text-body text-left py-2 hover:text-[var(--primary)] transition-smooth',
                    currentPage === item.page && !item.section && 'text-[var(--primary)]'
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}