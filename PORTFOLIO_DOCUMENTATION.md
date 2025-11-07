# Mathusiya Yoharajah - UI/UX Designer Portfolio

## Overview
This is a systems-first, responsive portfolio showcasing the work of Mathusiya Yoharajah, a Senior Graphic Designer & Video Editor with 1¾ years of experience.

## Design System

### Typography
- **Headings**: Inter (700 for Display/H1/H2, 600 for H3)
- **Body**: Poppins (400 for body text, 600 for medium weight)

### Color Tokens
```css
--primary: #6C21DC
--bg: #FFFFFF
--surface: #F8F9FB
--text: #151515
--muted: #6B7280
```

### Shadow Tokens
- `--shadow-sm`: Subtle elevation
- `--shadow-md`: Medium elevation
- `--shadow-lg`: High elevation

### Motion Tokens
- `--easing`: cubic-bezier(0.2, 0.8, 0.2, 1)
- `--duration-150`: 150ms
- `--duration-250`: 250ms
- `--duration-350`: 350ms

### Spacing Scale
4px, 8px, 12px, 16px, 24px, 32px, 48px

### Border Radius
- Cards: 16px
- CTAs: 24px
- Chips/Tags: 8px

### Breakpoints
- Mobile: 390px
- Tablet: 1024px
- Desktop: 1440px

## Components

### Core Components
1. **PortfolioButton** - Primary/Secondary/Link variants with size options (sm/md/lg)
2. **PortfolioCard** - Image card with title, description, tags, and hover effects
3. **Chip** - Tag component with selected state
4. **Metric** - Value/label pair for statistics
5. **GalleryItem** - Image with overlay title and category
6. **Navbar** - Responsive navigation with mobile menu
7. **Footer** - Contact info and social links

## Pages

### 1. Home (`/`)
**Sections:**
- **Hero**: Name, title, tagline, and CTAs (View Portfolio, Download Resume)
- **About**: Experience summary, skills chips, and design philosophy quote
- **Featured Work**: 4 main project cards (MindMap AI, 3AxisLabs, Mobile Apps, Business Portfolio)
- **Metrics**: Key statistics (300+ Blog Covers, 100+ Webinar Covers, etc.)
- **Contact**: Email, phone, and social media links

### 2. Landing Pages Index (`#landing-pages`)
Grid of 17 landing page case studies:
- Free Tool Main Landing Page
- Affiliate Landing Page
- Blog Landing Page
- MindMap iOS Landing Page
- Android & iOS Landing Page
- Channel Partner Landing Page
- Use Case Landing Page
- Feature Landing Page
- MindMap AI GPT Landing Page
- Brain Map Landing Page
- Concept Map Landing Page
- MindMap Software Landing Page
- MindMap Creator Landing Page
- MindMap Wrapper Landing Page
- MindMap Gallery Landing Page
- Features Landing Page
- Student Discount Landing Page

### 3. Case Study Template (`#case-study-{id}`)
**Structure:**
- Breadcrumb navigation back to projects
- Project header with role, year, and tags
- Overview: Problem, Goals, Constraints
- Process: Research, Wireframes, Design System, Key Screens
- Before/After comparison (for 3AxisLabs)
- Key Screens gallery
- Outcomes & Metrics
- Deliverables list
- Reflection & Next Steps
- Resume download section

**Featured Case Studies:**
- `mindmap-ai`: Comprehensive ecosystem design
- `3axislabs`: Website redesign with before/after
- Default template for landing pages

### 4. Gallery (`#gallery`)
**Features:**
- Category filter: All, Blog Covers, Webinar Covers, Social, YouTube, Events, Apps
- Sort by: Recent, Popular
- Responsive grid layout
- Hover overlay with title and category
- Gallery statistics section

**Notable Items:**
- Halloween 2024 designs
- YGC 2-year celebration banner
- Business cards and brochures
- App icons and badges
- YouTube thumbnails
- Webinar covers

## Working Links

### Navigation
All navbar links work in prototype mode:
- **Home** → Scrolls to home page top
- **Work** → Scrolls to Featured Work section
- **Landing Pages** → Navigates to Landing Pages Index
- **Gallery** → Navigates to Gallery page
- **Contact** → Scrolls to Contact section

### Call-to-Action Buttons
- **View Portfolio** → Landing Pages Index
- **Download Resume** → `https://example.com/Mathusiya_Yoharajah_Resume.pdf`

### Contact Links
- **Email Button** → `mailto:hello.mathusiya.design@gmail.com?subject=Portfolio%20Inquiry`
- **Phone Button** → `tel:+94771234567`
- **LinkedIn** → `https://www.linkedin.com/in/mathusiya-yoharajah`
- **Behance** → `https://www.behance.net/mathusiya`
- **Dribbble** → `https://dribbble.com/mathusiya`

### Project Navigation
- Featured Work cards → Navigate to corresponding case studies
- Landing page cards → Navigate to case study templates
- Case study breadcrumb → Navigate back to Landing Pages Index

## Deliverables Summary

### MindMap AI Ecosystem
- Website homepage and section designs
- Canvas UI with mind mapping tools
- Mobile navbar design
- Android & iOS app UI (complete flows)
- Chrome extension UI
- Preloader animations
- Badge and icon designs
- 300+ blog covers
- 100+ webinar covers
- YouTube thumbnails and playlist covers
- Social media cover templates
- 6 Stripo email templates
- Feature graphics for app stores (all sizes)
- Mailjet email covers

### 3AxisLabs
- Complete website redesign (10+ pages)
- Responsive layouts
- Component library
- Brand refresh guidelines
- Developer handoff documentation

### Other Projects
- InternHub / BusSeat / BusSwift app UI
- Yathu Finland business portfolio
- Latchmy Stall UI designs

## Responsive Behavior

### Desktop (1440px)
- Full 12-column grid
- All navigation in header
- 2-4 column content grids
- Large hero images

### Tablet (1024px)
- 6-column grid
- Hamburger menu appears
- 2-3 column content grids
- Adjusted typography scale

### Mobile (390px)
- 4-column grid
- Mobile drawer navigation
- Single column layouts
- Touch-optimized buttons

## Accessibility Features
- Minimum 4.5:1 contrast ratios
- 16px minimum body text
- Focus visible styles on all interactive elements
- Semantic HTML structure
- Alt text for all images
- ARIA labels on icon-only buttons

## Motion & Interaction
- Hover states on all buttons and cards
- Smooth scroll to anchors
- Image scale on hover
- Shadow elevation changes
- Transition timing uses design tokens
- Mobile-friendly touch targets

## Asset Export Specifications

### App Icons
- iOS: 1024px, 180px, 120px
- Android: 512px, 192px, 96px

### Social Graphics
- Open Graph: 1200×630
- Twitter: 1200×600
- Square: 1080×1080

### Web Assets
- Covers: @2x WebP + PNG fallback
- Thumbnails: 1:1 and 16:9 @2x

## Implementation Notes
- Built with React and TypeScript
- Styled with Tailwind CSS v4.0
- Uses shadcn/ui components where appropriate
- Custom design system in CSS variables
- Client-side routing with hash navigation
- No backend required - fully static
- Smooth scroll behavior enabled globally

## Resume PDF
Placeholder URL for hosted resume:
`https://example.com/Mathusiya_Yoharajah_Resume.pdf`

Replace this URL with actual hosted PDF link before deployment.
