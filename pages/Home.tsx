import React, { useEffect, useState } from 'react';
import { Mail, Phone, Linkedin, Dribbble, Sparkles, Zap, Palette, Code } from 'lucide-react';
import { PortfolioButton } from '../components/PortfolioButton';
import { PortfolioCard } from '../components/PortfolioCard';
import { Chip } from '../components/Chip';
import { Metric } from '../components/Metric';
import { ResumeDialog } from '../components/ResumeDialog';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    'UI/UX Design',
    'Web Redesign',
    'App UI',
    'Email Templates',
    'Marketing Collateral',
    'Feature Graphics',
    'Icons',
    'Motion/Prototyping'
  ];

  const featuredProjects = [
    {
      id: 'mindmap-ai',
      title: 'MindMap AI Ecosystem',
      description: 'Comprehensive design system spanning web, mobile, Chrome extension, and marketing assets for an AI-powered mind mapping platform.',
      image: 'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['UI/UX', 'Web', 'Mobile', 'Marketing']
    },
    {
      id: '3axislabs',
      title: '3AxisLabs Website Redesign',
      description: 'Modern layout with improved information hierarchy and refreshed brand identity for a technology company.',
      image: 'https://images.unsplash.com/photo-1649442746245-f51f4b76963f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwcmVkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzYxODE4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Web', 'Redesign', 'Branding']
    },
    {
      id: 'mobile-apps',
      title: 'InternHub / BusSeat / BusSwift',
      description: 'App and web UI designs with comprehensive marketing visuals for multiple mobile applications.',
      image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjB1aXxlbnwxfHx8fDE3NjE4MjIzODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Mobile', 'App UI', 'Marketing']
    },
    {
      id: 'business-portfolio',
      title: 'Yathu Finland & Latchmy Stall',
      description: 'Business portfolio and stall UI designs showcasing brand identity and visual communication.',
      image: 'https://images.unsplash.com/photo-1675119715594-30fde4bd3dbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwZGVzaWdufGVufDF8fHx8MTc2MTgxODY5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Branding', 'Portfolio', 'Visual Design']
    }
  ];

  const metrics = [
    { value: '300+', label: 'Blog Covers', icon: Palette },
    { value: '100+', label: 'Webinar Covers', icon: Zap },
    { value: '50+', label: 'YouTube Thumbnails', icon: Sparkles },
    { value: '20+', label: 'App Icons', icon: Code }
  ];

  return (
    <div className="pt-20 relative">
      {/* Animated Background Gradient */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-30 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, rgba(108, 33, 220, 0.15), transparent 40%)`
        }}
      />

      {/* Hero Section - Modern Full-Screen */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 z-0" style={{ background: 'var(--gradient-mesh)' }}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2QzIxREMiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6TTAgMTRjMC02LjYyNyA1LjM3My0xMiAxMi0xMnMxMiA1LjM3MyAxMiAxMi01LjM3MyAxMi0xMiAxMi0xMi01LjM3My0xMi0xMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 py-32 w-full">
          <div className="max-w-5xl space-y-12 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]"></span>
              </span>
              <span className="text-caption">Available for new projects</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-display gradient-text animate-fade-in" style={{ animationDelay: '0.1s' }}>
                Mathusiya Yoharajah
              </h1>
              <h2 className="text-h1 text-[var(--text)] opacity-90" style={{ animationDelay: '0.2s' }}>
                UI/UX & Visual Designer
              </h2>
              <div className="flex flex-wrap gap-3 text-h3 text-[var(--muted)]" style={{ animationDelay: '0.3s' }}>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"></span>
                  MindMap AI
                </span>
                <span className="text-[var(--muted)]/50">•</span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]"></span>
                  3AxisLabs
                </span>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-h3 text-[var(--muted)] max-w-3xl leading-relaxed" style={{ animationDelay: '0.4s' }}>
              Designing intelligent, beautiful, and functional experiences across web, mobile, and brand ecosystems.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-6 pt-4" style={{ animationDelay: '0.5s' }}>
              <PortfolioButton 
                size="lg"
                onClick={() => onNavigate('landing-pages')}
              >
                <Sparkles size={20} />
                View Portfolio
              </PortfolioButton>
              <ResumeDialog>
                <PortfolioButton 
                  variant="secondary"
                  size="lg"
                >
                  Download Resume
                </PortfolioButton>
              </ResumeDialog>
            </div>
          </div>
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[var(--primary)]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[var(--primary-light)]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Metrics Strip - Glass Effect */}
      <section className="relative py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="glass rounded-[var(--radius-xl)] p-12 shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center space-y-4 group">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary shadow-lg group-hover:shadow-glow transition-all group-hover:scale-110 mb-4">
                    <metric.icon size={28} className="text-white" />
                  </div>
                  <div className="text-h1 gradient-text">{metric.value}</div>
                  <div className="text-body text-[var(--muted)]">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Bento Grid Style */}
      <section className="py-32 relative">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - Spans 2 columns */}
            <div className="lg:col-span-2 bg-white rounded-[var(--radius-xl)] p-12 shadow-lg hover:shadow-xl transition-all border border-[var(--border)]">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--primary)]/10 rounded-full">
                  <Sparkles size={16} className="text-[var(--primary)]" />
                  <span className="text-caption text-[var(--primary)]">About Me</span>
                </div>
                
                <h2 className="text-h1">Creating Meaningful Digital Experiences</h2>
                
                <p className="text-h3 text-[var(--muted)] leading-relaxed">
                  With 1¾ years of experience in cross-platform design, I specialize in UI/UX, branding, and marketing design. 
                  My work spans from enterprise applications to marketing campaigns, always focusing on the intersection of beauty and functionality.
                </p>
                
                <blockquote className="relative pl-8 border-l-4 border-[var(--primary)] py-4">
                  <p className="text-h3 italic gradient-text">
                    "I believe great design connects emotion with function."
                  </p>
                </blockquote>
              </div>
            </div>

            {/* Skills Card - 1 column */}
            <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] rounded-[var(--radius-xl)] p-12 shadow-lg hover:shadow-xl transition-all text-white">
              <div className="space-y-8">
                <h3 className="text-h2">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-caption border border-white/30 hover:bg-white/30 transition-all hover:scale-105 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section - Bento Grid */}
      <section id="work" className="py-32 scroll-mt-20 bg-[var(--surface)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="space-y-16">
            {/* Section Header */}
            <div className="text-center space-y-6 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full shadow-lg">
                <Palette size={16} className="text-[var(--primary)]" />
                <span className="text-caption text-[var(--primary)]">Portfolio</span>
              </div>
              <h2 className="text-h1">Featured Work</h2>
              <p className="text-h3 text-[var(--muted)]">
                A selection of key projects showcasing design systems, web applications, mobile experiences, and marketing campaigns.
              </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
              {/* Large Card - Spans 2 columns */}
              <div className="lg:col-span-2 lg:row-span-1">
                <PortfolioCard
                  image={featuredProjects[0].image}
                  title={featuredProjects[0].title}
                  description={featuredProjects[0].description}
                  tags={featuredProjects[0].tags}
                  onClick={() => onNavigate(`case-study-${featuredProjects[0].id}`)}
                  ratio="16:9"
                />
              </div>

              {/* Regular Cards */}
              {featuredProjects.slice(1).map((project) => (
                <PortfolioCard
                  key={project.id}
                  image={project.image}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  onClick={() => onNavigate(`case-study-${project.id}`)}
                />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center pt-8">
              <PortfolioButton
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('landing-pages')}
              >
                View All Projects
              </PortfolioButton>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Modern Glass Card */}
      <section id="contact" className="py-32 scroll-mt-20 relative">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-[var(--radius-xl)] p-16 shadow-xl text-center space-y-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--primary)]/10 rounded-full">
                  <Mail size={16} className="text-[var(--primary)]" />
                  <span className="text-caption text-[var(--primary)]">Get in Touch</span>
                </div>
                
                <h2 className="text-h1">Let's Create Something Amazing</h2>
                <p className="text-h3 text-[var(--muted)] max-w-2xl mx-auto">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                <PortfolioButton
                  variant="primary"
                  size="lg"
                  href="mailto:hello.mathusiya.design@gmail.com?subject=Portfolio%20Inquiry"
                >
                  <Mail size={20} />
                  Email Me
                </PortfolioButton>
                <PortfolioButton
                  variant="secondary"
                  size="lg"
                  href="tel:+94771234567"
                >
                  <Phone size={20} />
                  Call Me
                </PortfolioButton>
              </div>

              <div className="pt-8 border-t border-[var(--border)]">
                <p className="text-body text-[var(--muted)] mb-6">Connect with me</p>
                <div className="flex justify-center gap-6">
                  {[
                    { icon: Linkedin, href: 'https://www.linkedin.com/in/mathusiya-yoharajah', label: 'LinkedIn' },
                    { icon: Dribbble, href: 'https://dribbble.com/mathusiya', label: 'Dribbble' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-5 bg-white rounded-2xl hover:gradient-primary shadow-md hover:shadow-glow transition-all hover:-translate-y-1"
                      aria-label={social.label}
                    >
                      <social.icon size={24} className="text-[var(--text)] group-hover:text-white transition-colors" />
                    </a>
                  ))}
                  <a
                    href="https://www.behance.net/mathusiya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 bg-white rounded-2xl hover:gradient-primary shadow-md hover:shadow-glow transition-all hover:-translate-y-1"
                    aria-label="Behance"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[var(--text)] group-hover:text-white transition-colors">
                      <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}