export type ExperienceAccent = 'green' | 'yellow' | 'red';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  accent: ExperienceAccent;
  highlights: string[];
  tech: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Frontend Developer',
    company: 'Freelance & Client Projects',
    period: '2025 – Present',
    location: 'Remote',
    accent: 'green',
    highlights: [
      'Built responsive single-page applications using React, TypeScript, and Tailwind CSS with reusable UI primitives.',
      'Improved layout consistency and mobile usability across 375px–1440px viewports with semantic HTML and keyboard-accessible controls.',
      'Optimized static Vite production bundles for fast first load without backend dependencies.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'exp-2',
    role: 'UI & Design System Builder',
    company: 'Component Architecture Focus',
    period: '2024 – 2025',
    location: 'Remote / Hybrid',
    accent: 'yellow',
    highlights: [
      'Engineered token-driven CSS variable themes supporting instant Dark & Light switching.',
      'Built accessible interactive widgets including keyboard drawers, scroll-spy navbars, and reduced-motion scroll choreography.',
      'Standardized modular Button, Card, Badge, and SectionHeading components across sections.',
    ],
    tech: ['CSS Tokens', 'Accessibility', 'Figma', 'React'],
  },
  {
    id: 'exp-3',
    role: 'Full-Stack Web Foundations',
    company: 'Independent & Team Builds',
    period: '2023 – 2024',
    location: 'Yangon / Remote',
    accent: 'red',
    highlights: [
      'Integrated REST APIs with loading skeletons, debounced search, and predictable Zustand state stores.',
      'Collaborated using Git feature branches, clean commit workflows, and automated TypeScript build checks.',
      'Deployed production-ready static web applications on Vercel, Netlify, and GitHub Pages.',
    ],
    tech: ['REST APIs', 'Zustand', 'Git', 'Vercel'],
  },
];
