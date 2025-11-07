import React from 'react';
import { PortfolioCard } from '../components/PortfolioCard';

interface LandingPagesIndexProps {
  onNavigate: (page: string) => void;
}

export function LandingPagesIndex({ onNavigate }: LandingPagesIndexProps) {
  const landingPages = [
    {
      id: 'free-tool',
      title: 'Free Tool Main Landing Page',
      description: 'Conversion-focused landing page for MindMap AI\'s free tool offering.',
      image: 'https://images.unsplash.com/photo-1760008486593-a85315610136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kaW5nJTIwcGFnZSUyMHdlYiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE3MTgzNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Conversion']
    },
    {
      id: 'affiliate',
      title: 'Affiliate Landing Page',
      description: 'Partner program landing page with clear CTAs and benefit highlights.',
      image: 'https://images.unsplash.com/photo-1662034646468-5c5c17b8776b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb252ZXJzaW9uJTIwZnVubmVsJTIwZGVzaWdufGVufDF8fHx8MTc2MTgyMjQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Conversion']
    },
    {
      id: 'blog',
      title: 'Blog Landing Page',
      description: 'Content hub with engaging article cards and category navigation.',
      image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE4MjI0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Content']
    },
    {
      id: 'ios',
      title: 'MindMap iOS Landing Page',
      description: 'App Store-optimized landing page showcasing iOS features.',
      image: 'https://images.unsplash.com/photo-1573331237592-bf05a179bfe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBsYW5kaW5nJTIwcGFnZXxlbnwxfHx8fDE3NjE4MjI0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'iOS', 'Mobile']
    },
    {
      id: 'android-ios',
      title: 'Android & iOS Landing Page',
      description: 'Cross-platform landing page highlighting mobile app features.',
      image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjB1aXxlbnwxfHx8fDE3NjE4MjIzODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Mobile', 'Conversion']
    },
    {
      id: 'channel-partner',
      title: 'Channel Partner Landing Page',
      description: 'B2B landing page for channel partnership opportunities.',
      image: 'https://images.unsplash.com/photo-1685189844412-abfbd1e6fe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwcHJvZHVjdCUyMHBhZ2V8ZW58MXx8fHwxNzYxODIyNDQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'B2B', 'Conversion']
    },
    {
      id: 'use-case',
      title: 'Use Case Landing Page',
      description: 'Industry-specific landing page demonstrating product applications.',
      image: 'https://images.unsplash.com/photo-1760008486593-a85315610136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kaW5nJTIwcGFnZSUyMHdlYiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE3MTgzNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Use Cases']
    },
    {
      id: 'feature',
      title: 'Feature Landing Page',
      description: 'Deep-dive landing page highlighting specific product features.',
      image: 'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Features']
    },
    {
      id: 'ai-gpt',
      title: 'MindMap AI GPT Landing Page',
      description: 'AI-powered features landing page with GPT integration highlights.',
      image: 'https://images.unsplash.com/photo-1662034646468-5c5c17b8776b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb252ZXJzaW9uJTIwZnVubmVsJTIwZGVzaWdufGVufDF8fHx8MTc2MTgyMjQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'AI', 'Web']
    },
    {
      id: 'brain-map',
      title: 'Brain Map Landing Page',
      description: 'Specialized landing page for brain mapping functionality.',
      image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE4MjI0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Features']
    },
    {
      id: 'concept-map',
      title: 'Concept Map Landing Page',
      description: 'Educational focus landing page for concept mapping tools.',
      image: 'https://images.unsplash.com/photo-1685189844412-abfbd1e6fe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwcHJvZHVjdCUyMHBhZ2V8ZW58MXx8fHwxNzYxODIyNDQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Education', 'Web']
    },
    {
      id: 'software',
      title: 'MindMap Software Landing Page',
      description: 'Product overview landing page with software features and pricing.',
      image: 'https://images.unsplash.com/photo-1760008486593-a85315610136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kaW5nJTIwcGFnZSUyMHdlYiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE3MTgzNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Product']
    },
    {
      id: 'creator',
      title: 'MindMap Creator Landing Page',
      description: 'Creator-focused landing page emphasizing ease of use.',
      image: 'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Creator']
    },
    {
      id: 'wrapper',
      title: 'MindMap Wrapper Landing Page',
      description: 'Technical landing page for wrapper integration and APIs.',
      image: 'https://images.unsplash.com/photo-1662034646468-5c5c17b8776b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb252ZXJzaW9uJTIwZnVubmVsJTIwZGVzaWdufGVufDF8fHx8MTc2MTgyMjQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Technical', 'Web']
    },
    {
      id: 'gallery',
      title: 'MindMap Gallery Landing Page',
      description: 'Showcase landing page featuring user-created mindmaps.',
      image: 'https://images.unsplash.com/photo-1573331237592-bf05a179bfe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBsYW5kaW5nJTIwcGFnZXxlbnwxfHx8fDE3NjE4MjI0NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Gallery', 'Web']
    },
    {
      id: 'features',
      title: 'Features Landing Page',
      description: 'Comprehensive features overview with comparison matrix.',
      image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBjYW1wYWlnbiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE4MjI0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Web', 'Features']
    },
    {
      id: 'student-discount',
      title: 'Student Discount Landing Page',
      description: 'Educational pricing landing page targeting students and educators.',
      image: 'https://images.unsplash.com/photo-1685189844412-abfbd1e6fe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwcHJvZHVjdCUyMHBhZ2V8ZW58MXx8fHwxNzYxODIyNDQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Landing', 'Education', 'Pricing']
    }
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-h1">Landing Pages</h1>
            <p className="text-h3 text-[var(--muted)]">
              A comprehensive collection of conversion-optimized landing pages designed for MindMap AI, 
              covering various use cases, features, and target audiences.
            </p>
          </div>
        </div>
      </section>

      {/* Landing Pages Grid */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {landingPages.map((page) => (
              <PortfolioCard
                key={page.id}
                image={page.image}
                title={page.title}
                description={page.description}
                tags={page.tags}
                onClick={() => onNavigate(`case-study-${page.id}`)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
