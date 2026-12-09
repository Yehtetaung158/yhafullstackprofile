export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Frontend Developer (Freelance / Projects)',
    company: 'Self-Employed',
    period: '2025 – Present',
    location: 'Remote',
    highlights: [
      'Built responsive single-page applications using React, TypeScript, and Tailwind CSS with reusable UI component primitives.',
      'Improved layout consistency and mobile usability across 375px–1280px viewports with semantic HTML and keyboard-accessible controls.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
];
