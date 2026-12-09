export type ProjectCategory = 'React' | 'UI/UX' | 'Full-Stack';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  thumbnail?: string;
  previewVariant?: 'storefront' | 'telemetry';
  description: string;
  highlights: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'React',
  'UI/UX',
  'Full-Stack',
];

export const projects: ProjectItem[] = [
  {
    id: 'project-1',
    title: 'Developer Task & Sprint Tracker',
    tagline: 'Kanban-style productivity board with instant filtering and local persistence.',
    category: 'React',
    thumbnail: '/images/projects/project-1.jpg',
    description:
      'Designed and built a fast task management interface featuring keyboard shortcuts, priority filters, and zero-backend localStorage state sync.',
    highlights: [
      'Modular card & modal architecture with TypeScript strict mode',
      'Accessible drag/status transitions and responsive mobile layout',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername',
  },
  {
    id: 'project-2',
    title: 'REST API Analytics Dashboard',
    tagline: 'Clean metrics dashboard consuming public APIs with caching and loading skeletons.',
    category: 'React',
    thumbnail: '/images/projects/project-2.jpg',
    description:
      'Built an interactive data dashboard with optimistic UI states, search debouncing, and clear error recovery patterns.',
    highlights: [
      'State management with Zustand and clean API service wrappers',
      'Responsive grid cards and theme-aware visualizations',
    ],
    techStack: ['React', 'REST API', 'Zustand', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername',
  },
  {
    id: 'project-3',
    title: 'Design System Component Kit',
    tagline: 'Accessible React UI primitives built to WCAG AA contrast and keyboard standards.',
    category: 'UI/UX',
    thumbnail: '/images/projects/project-3.jpg',
    description:
      'Crafted a lightweight component library documenting tokens, focus rings, button variants, and responsive layout primitives.',
    highlights: [
      'Consistent CSS custom properties for dark and light themes',
      'Full keyboard navigation and reduced-motion support',
    ],
    techStack: ['React', 'TypeScript', 'CSS Tokens', 'Accessibility'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername',
  },
  {
    id: 'project-4',
    title: 'Modern Storefront & Cart UI',
    tagline: 'High-conversion e-commerce storefront with instant variant filtering and drawer cart.',
    category: 'Full-Stack',
    previewVariant: 'storefront',
    description:
      'Implemented a responsive product catalog with URL-synced filters, optimistic cart updates, and streamlined checkout validation.',
    highlights: [
      'URL search-param state synchronization for shareable filter views',
      'Slide-over cart drawer with keyboard trap and Esc-to-close support',
    ],
    techStack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername',
  },
  {
    id: 'project-5',
    title: 'Real-Time Geo & Telemetry App',
    tagline: 'Responsive forecasting and live telemetry client with debounced location search.',
    category: 'React',
    previewVariant: 'telemetry',
    description:
      'Built a fast client-side weather and telemetry explorer with clean hourly charts, saved locations, and resilient offline fallbacks.',
    highlights: [
      'Custom lightweight SVG sparklines with zero heavy chart bundles',
      'Graceful error boundaries and cached recent searches',
    ],
    techStack: ['React', 'TypeScript', 'REST API', 'SVG Charts'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername',
  },
];
