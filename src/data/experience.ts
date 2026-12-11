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

export type ExperienceHighlightAccent = 'green' | 'yellow' | 'red';

export interface ExperienceHighlight {
  id: string;
  company: string;
  role: string;
  summary: string;
  details: string[];
  tags: string[];
  accent: ExperienceHighlightAccent;
}

export const experienceHighlights: ExperienceHighlight[] = [
  {
    id: 'money-transfer',
    company: 'Money Transfer Service',
    role: 'Dashboard & Mobile App',
    summary: 'Built a management dashboard and a mobile experience for end users.',
    details: [
      'Wrapped the end-user experience with React Native and published the app on Google Play.',
      'Around 150 users currently use the app.',
    ],
    tags: ['React Native', 'Google Play', '~150 users'],
    accent: 'yellow',
  },
  {
    id: 'delivery-management',
    company: 'Delivery Company',
    role: 'Management Dashboard',
    summary: 'Built a management dashboard for a delivery company.',
    details: [],
    tags: ['Dashboard', 'Delivery Operations'],
    accent: 'green',
  },
  {
    id: 'global-wave',
    company: 'Global Wave',
    role: 'Jira Forge App Developer',
    summary: 'Building and maintaining Jira Forge apps for team management for over a year.',
    details: [],
    tags: ['Jira Forge', 'Team Management', '1+ year'],
    accent: 'red',
  },
  {
    id: 'global-wave-n8n',
    company: 'Global Wave',
    role: 'Jira Forge App Developer',
    summary: 'Building and maintaining Jira Forge apps for team management for over a year.',
    details: [],
    tags: ['Jira Forge', 'Team Management', '1+ year'],
    accent: 'red',
  },
  {
    id: 'bib',
    company: 'BIB Company',
    role: 'Customer Service & Software Tester',
    summary: 'Worked in customer service and software testing.',
    details: [],
    tags: ['Customer Service', 'Software Testing'],
    accent: 'yellow',
  },
];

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
