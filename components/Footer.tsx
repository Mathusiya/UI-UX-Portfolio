import React from 'react';
import { Mail, Linkedin, Dribbble } from 'lucide-react';
import { PortfolioButton } from './PortfolioButton';
import { ResumeDialog } from './ResumeDialog';

export function Footer() {
  const socialLinks = [
    { icon: Mail, href: 'mailto:hello.mathusiya.design@gmail.com', label: 'Email' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/mathusiya-yoharajah', label: 'LinkedIn' },
    { icon: Dribbble, href: 'https://dribbble.com/mathusiya', label: 'Dribbble' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[var(--surface)] to-white border-t border-[var(--border)] py-20 lg:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-mesh)' }}></div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-h2 gradient-text">Mathusiya Yoharajah</h3>
            <p className="text-body text-[var(--muted)] leading-relaxed">
              UI/UX & Visual Designer crafting intelligent, beautiful, and functional experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-h3">Quick Actions</h4>
            <div className="flex flex-col gap-4">
              <PortfolioButton 
                variant="secondary" 
                size="sm"
                href="mailto:hello.mathusiya.design@gmail.com?subject=Portfolio%20Inquiry"
              >
                <Mail size={16} />
                Email Me
              </PortfolioButton>
              <ResumeDialog>
                <PortfolioButton 
                  variant="secondary" 
                  size="sm"
                >
                  Download Resume
                </PortfolioButton>
              </ResumeDialog>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h4 className="text-h3">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group p-4 bg-white rounded-xl hover:gradient-primary shadow-md hover:shadow-glow transition-all hover:-translate-y-1"
                  aria-label={social.label}
                >
                  <social.icon size={20} className="text-[var(--text)] group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-body text-[var(--muted)]">
            © {new Date().getFullYear()} Mathusiya Yoharajah. All rights reserved.
          </p>
          <p className="text-caption text-[var(--muted)]">
            Designed with passion & precision ✨
          </p>
        </div>
      </div>
    </footer>
  );
}