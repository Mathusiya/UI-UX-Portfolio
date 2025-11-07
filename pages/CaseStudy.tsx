import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { PortfolioButton } from '../components/PortfolioButton';
import { Chip } from '../components/Chip';
import { Metric } from '../components/Metric';

interface CaseStudyProps {
  projectId: string;
  onNavigate: (page: string) => void;
}

export function CaseStudy({ projectId, onNavigate }: CaseStudyProps) {
  // Define case study data
  const caseStudies: Record<string, any> = {
    'mindmap-ai': {
      title: 'MindMap AI Ecosystem',
      role: 'Senior UI/UX Designer',
      year: '2023-2024',
      tags: ['UI/UX', 'Web', 'Mobile', 'Marketing', 'Design System'],
      hero: 'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      overview: {
        problem: 'MindMap AI needed a comprehensive design system and visual identity across all touchpoints including web platform, mobile apps, Chrome extension, and extensive marketing materials.',
        goals: [
          'Create a cohesive design system spanning multiple platforms',
          'Design intuitive interfaces for complex mind mapping features',
          'Develop scalable marketing asset templates',
          'Maintain brand consistency across 300+ blog covers and 100+ webinar covers'
        ],
        constraints: [
          'Multiple platforms with different design requirements',
          'High-volume content creation needs',
          'Rapid iteration cycles',
          'Cross-platform consistency challenges'
        ]
      },
      process: {
        research: 'Conducted competitive analysis of mind mapping tools, studied user workflows, and identified key pain points in existing interfaces.',
        wireframes: 'Created low-fidelity wireframes for all major touchpoints, focusing on information hierarchy and user flows.',
        designSystem: 'Developed comprehensive design system with reusable components, color tokens, typography scales, and icon library.',
        keyScreens: [
          'Homepage and landing page variations',
          'Canvas UI with collaborative features',
          'Mobile navigation and responsive layouts',
          'Chrome extension compact interface',
          'Marketing templates (blog, webinar, social media)'
        ]
      },
      deliverables: [
        'Website homepage and section designs',
        'Canvas UI with mind mapping tools',
        'Mobile navbar and navigation system',
        'Android & iOS app UI (full flows)',
        'Chrome extension UI',
        'Preloader animations',
        'Badge and icon designs',
        'YouTube thumbnail templates',
        '300+ blog cover designs',
        '100+ webinar cover designs',
        'Social media cover templates',
        '6 Stripo email templates',
        'Feature graphics for app stores (all sizes)',
        'Mailjet email covers'
      ],
      outcomes: [
        { value: '45%', label: 'Increase in User Engagement' },
        { value: '300+', label: 'Blog Covers Created' },
        { value: '100+', label: 'Webinar Covers Designed' },
        { value: '4.8★', label: 'App Store Rating' }
      ],
      images: [
        'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjB1aXxlbnwxfHx8fDE3NjE4MjIzODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1629494893504-d41e26a02631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlJTIwbW9ja3VwfGVufDF8fHx8MTc2MTc0MjI5OHww&ixlib=rb-4.1.0&q=80&w=1080'
      ],
      reflection: 'This project demonstrated the importance of systematic design thinking at scale. Creating templates and reusable components was crucial for maintaining consistency across hundreds of marketing assets while allowing for creative variation.'
    },
    '3axislabs': {
      title: '3AxisLabs Website Redesign',
      role: 'UI/UX Designer',
      year: '2024',
      tags: ['Web', 'Redesign', 'Branding', 'B2B'],
      hero: 'https://images.unsplash.com/photo-1649442746245-f51f4b76963f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwcmVkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzYxODE4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      overview: {
        problem: 'The existing 3AxisLabs website had outdated design patterns, poor information hierarchy, and didn\'t reflect the company\'s modern technology capabilities.',
        goals: [
          'Modernize visual design language',
          'Improve information architecture and content hierarchy',
          'Enhance mobile responsiveness',
          'Strengthen brand identity'
        ],
        constraints: [
          'Limited development timeline',
          'Need to maintain existing SEO performance',
          'Preserve key conversion funnels',
          'Work within existing CMS limitations'
        ]
      },
      process: {
        research: 'Analyzed user behavior data, conducted stakeholder interviews, and performed competitive analysis of similar tech companies.',
        wireframes: 'Developed comprehensive wireframes focusing on improved navigation, clearer value propositions, and stronger calls-to-action.',
        designSystem: 'Created a refreshed design system with modern typography, refined color palette, and new component library.',
        keyScreens: [
          'Homepage with hero section and service overview',
          'Services pages with detailed offerings',
          'About and team pages',
          'Contact and portfolio sections',
          'Blog and resources area'
        ]
      },
      deliverables: [
        'Complete website redesign (10+ pages)',
        'Responsive layouts for all breakpoints',
        'Component library and design system',
        'Brand refresh guidelines',
        'Developer handoff documentation'
      ],
      outcomes: [
        { value: '62%', label: 'Increase in Session Duration' },
        { value: '38%', label: 'Bounce Rate Reduction' },
        { value: '3.2x', label: 'More Lead Conversions' },
        { value: '95%', label: 'Mobile Performance Score' }
      ],
      beforeAfter: {
        before: 'https://images.unsplash.com/photo-1547194936-28214bd75193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBwcm9jZXNzJTIwd29ya2Zsb3d8ZW58MXx8fHwxNzYxNzgxMTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        after: 'https://images.unsplash.com/photo-1649442746245-f51f4b76963f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwcmVkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzYxODE4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080'
      },
      images: [
        'https://images.unsplash.com/photo-1649442746245-f51f4b76963f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwcmVkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzYxODE4Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1629494893504-d41e26a02631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlJTIwbW9ja3VwfGVufDF8fHx8MTc2MTc0MjI5OHww&ixlib=rb-4.1.0&q=80&w=1080'
      ],
      reflection: 'The redesign successfully balanced aesthetic modernization with business objectives. The before/after metrics clearly demonstrate the value of thoughtful design decisions backed by user research.'
    }
  };

  // Default case study for landing pages
  const defaultCaseStudy = {
    title: 'Landing Page Design',
    role: 'UI/UX Designer',
    year: '2023-2024',
    tags: ['Landing', 'Web', 'Conversion'],
    hero: 'https://images.unsplash.com/photo-1760008486593-a85315610136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kaW5nJTIwcGFnZSUyMHdlYiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE3MTgzNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    overview: {
      problem: 'Needed to create high-converting landing pages optimized for specific user segments and use cases.',
      goals: [
        'Maximize conversion rates',
        'Clear value proposition',
        'Mobile-first responsive design',
        'Fast loading performance'
      ],
      constraints: [
        'Marketing campaign timelines',
        'A/B testing requirements',
        'SEO optimization needs'
      ]
    },
    process: {
      research: 'Analyzed user behavior patterns, identified key conversion drivers, and studied successful landing page examples.',
      wireframes: 'Created conversion-focused wireframes with clear visual hierarchy and strategic CTA placement.',
      designSystem: 'Applied existing MindMap AI design system with landing page-specific optimizations.',
      keyScreens: [
        'Hero section with compelling headline',
        'Benefits and features showcase',
        'Social proof and testimonials',
        'Call-to-action sections',
        'Mobile-optimized layouts'
      ]
    },
    deliverables: [
      'Responsive landing page design',
      'Multiple CTA variations for A/B testing',
      'Mobile and desktop layouts',
      'Developer handoff specifications'
    ],
    outcomes: [
      { value: '28%', label: 'Conversion Rate' },
      { value: '3.5min', label: 'Avg. Time on Page' },
      { value: '18%', label: 'Bounce Rate' },
      { value: '92', label: 'PageSpeed Score' }
    ],
    images: [
      'https://images.unsplash.com/photo-1760008486593-a85315610136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kaW5nJTIwcGFnZSUyMHdlYiUyMGRlc2lnbnxlbnwxfHx8fDE3NjE3MTgzNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758611974287-8ca7147860a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxNzM3Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    reflection: 'Landing page design requires balancing persuasion with user experience. Every element should serve the conversion goal while maintaining trust and clarity.'
  };

  const project = caseStudies[projectId] || defaultCaseStudy;

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <section className="py-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <button
            onClick={() => onNavigate('landing-pages')}
            className="flex items-center gap-2 text-body text-[var(--muted)] hover:text-[var(--primary)] transition-smooth"
          >
            <ArrowLeft size={20} />
            All Projects
          </button>
        </div>
      </section>

      {/* Hero */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-h1">{project.title}</h1>
              <div className="flex flex-wrap gap-4 text-body text-[var(--muted)]">
                <span>{project.role}</span>
                <span>•</span>
                <span>{project.year}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag: string, index: number) => (
                  <Chip key={index}>{tag}</Chip>
                ))}
              </div>
            </div>
            
            <div className="rounded-[var(--radius-card)] overflow-hidden shadow-lg">
              <img 
                src={project.hero} 
                alt={project.title}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-12 lg:py-16 bg-[var(--surface)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-h2 mb-6">Overview</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-h3 mb-4">Problem</h3>
                  <p className="text-body text-[var(--muted)]">{project.overview.problem}</p>
                </div>
                
                <div>
                  <h3 className="text-h3 mb-4">Goals</h3>
                  <ul className="space-y-2">
                    {project.overview.goals.map((goal: string, index: number) => (
                      <li key={index} className="text-body text-[var(--muted)] flex gap-3">
                        <span className="text-[var(--primary)] mt-1">→</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-h3 mb-4">Constraints</h3>
                  <ul className="space-y-2">
                    {project.overview.constraints.map((constraint: string, index: number) => (
                      <li key={index} className="text-body text-[var(--muted)] flex gap-3">
                        <span className="text-[var(--muted)] mt-1">•</span>
                        <span>{constraint}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-h2">Design Process</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-h3 mb-4">Research</h3>
                <p className="text-body text-[var(--muted)]">{project.process.research}</p>
              </div>
              
              <div>
                <h3 className="text-h3 mb-4">Wireframes & IA</h3>
                <p className="text-body text-[var(--muted)]">{project.process.wireframes}</p>
              </div>
              
              <div>
                <h3 className="text-h3 mb-4">Design System</h3>
                <p className="text-body text-[var(--muted)]">{project.process.designSystem}</p>
              </div>
              
              <div>
                <h3 className="text-h3 mb-4">Key Screens</h3>
                <ul className="space-y-2">
                  {project.process.keyScreens.map((screen: string, index: number) => (
                    <li key={index} className="text-body text-[var(--muted)] flex gap-3">
                      <span className="text-[var(--primary)] mt-1">✓</span>
                      <span>{screen}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After (if available) */}
      {project.beforeAfter && (
        <section className="py-12 lg:py-16 bg-[var(--surface)]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="space-y-8">
              <h2 className="text-h2 text-center">Before & After</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="rounded-[var(--radius-card)] overflow-hidden shadow-md">
                    <img 
                      src={project.beforeAfter.before} 
                      alt="Before redesign"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                  <p className="text-center text-h3 text-[var(--muted)]">Before</p>
                </div>
                <div className="space-y-4">
                  <div className="rounded-[var(--radius-card)] overflow-hidden shadow-md">
                    <img 
                      src={project.beforeAfter.after} 
                      alt="After redesign"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                  <p className="text-center text-h3 text-[var(--primary)]">After</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Key Screens Gallery */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="space-y-8">
            <h2 className="text-h2">Key Screens</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.images.map((image: string, index: number) => (
                <div key={index} className="rounded-[var(--radius-card)] overflow-hidden shadow-md">
                  <img 
                    src={image} 
                    alt={`Screen ${index + 1}`}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-12 lg:py-16 bg-[var(--surface)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="space-y-12">
            <h2 className="text-h2 text-center">Outcomes & Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {project.outcomes.map((outcome: any, index: number) => (
                <Metric key={index} value={outcome.value} label={outcome.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-h2">Deliverables</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.deliverables.map((deliverable: string, index: number) => (
                <div key={index} className="flex gap-3 p-4 bg-[var(--surface)] rounded-lg">
                  <ExternalLink size={20} className="text-[var(--primary)] flex-shrink-0 mt-0.5" />
                  <span className="text-body">{deliverable}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reflection */}
      {project.reflection && (
        <section className="py-12 lg:py-16 bg-[var(--surface)]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto space-y-6">
              <h2 className="text-h2">Reflection & Next Steps</h2>
              <p className="text-h3 text-[var(--muted)]">{project.reflection}</p>
            </div>
          </div>
        </section>
      )}

      {/* Resume Note */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center bg-[var(--surface)] rounded-[var(--radius-card)] p-8 space-y-4">
            <h3 className="text-h3">Resume PDF Link</h3>
            <p className="text-body text-[var(--muted)]">
              Download Resume URL: https://example.com/Mathusiya_Yoharajah_Resume.pdf
            </p>
            <PortfolioButton
              variant="primary"
              href="https://example.com/Mathusiya_Yoharajah_Resume.pdf"
            >
              Download Full Resume
            </PortfolioButton>
          </div>
        </div>
      </section>
    </div>
  );
}
