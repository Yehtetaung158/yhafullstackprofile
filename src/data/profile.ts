export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail';
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface SpotlightCard {
  id: string;
  tag: string;
  dayOrCode: string;
  subLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  featured?: boolean;
}

export interface ProfileData {
  fullName: string;
  spacedFirstName: string;
  heroSurnameOrRole: string;
  heroWatermark: string;
  brandMark: string;
  displayTitle: string;
  headline: string;
  heroSummary: string;
  location: string;
  availabilityStatus: string;
  email: string;
  resumeUrl: string;
  heroImages: {
    dark: string;
    light: string;
  };
  aboutImage: string;
  spotlightCards: SpotlightCard[];
  aboutTitle: string;
  aboutParagraphs: string[];
  aboutHighlights: AboutHighlight[];
  socialLinks: SocialLink[];
}

export const profile: ProfileData = {
  fullName: 'Ye Htet Aung',
  spacedFirstName: 'YE HTET AUNG',
  heroSurnameOrRole: 'DEVELOPER',
  heroWatermark: '10',
  brandMark: 'YHA.dev',
  displayTitle: 'Frontend Developer · React & TypeScript',
  headline: 'Building fast, expressive interfaces with React & TypeScript.',
  heroSummary:
    'Frontend developer focused on clean component architecture, responsive design systems, and sharp production-ready user experiences.',
  location: 'Open to Remote / Hybrid',
  availabilityStatus: 'Available for Frontend / React Roles',
  email: 'hello@yehtetaung.dev',
  resumeUrl: '/resume/YeHtetAung-CV.pdf',
  heroImages: {
    dark: '/images/profile/hero-visual.jpeg',
    light: '/images/profile/hero-visual-white.jpeg',
  },
  aboutImage: '/images/profile/about-brand.jpg',
  spotlightCards: [
    {
      id: 'spot-1',
      tag: 'CORE STACK',
      dayOrCode: 'TS',
      subLabel: 'REACT',
      title: 'SPA Architecture',
      subtitle: 'Modular UI & Strict Types',
      meta: 'Vite · Tailwind · Zustand',
    },
    {
      id: 'spot-2',
      tag: 'AVAILABILITY',
      dayOrCode: '01',
      subLabel: 'OPEN',
      title: 'Frontend / React Role',
      subtitle: 'Ready for Immediate Impact',
      meta: 'Full-Time · Remote / Hybrid',
      featured: true,
    },
    {
      id: 'spot-3',
      tag: 'ENGINEERING',
      dayOrCode: 'AA',
      subLabel: 'WCAG',
      title: 'Quality & Speed',
      subtitle: 'Accessible Responsive Builds',
      meta: '375px – 1440px Verified',
    },
  ],
  aboutTitle: 'THE ENGINEERING BRAND',
  aboutParagraphs: [
    'I approach frontend engineering with the same precision and discipline seen in championship-level craft: clean component boundaries, predictable state, and zero wasted motion.',
    'Specializing in React, TypeScript, and modern CSS design systems, I collaborate closely with product and design teams to turn complex specs into responsive, accessible web applications.',
  ],
  aboutHighlights: [
    { label: 'Core Stack', value: 'React 19, TypeScript, Tailwind CSS' },
    { label: 'Craft & Standards', value: 'WCAG AA Accessibility, Semantic HTML, Responsive QA' },
    { label: 'Workflow', value: 'Spec-Driven Development, Git, Vite Static Builds' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/yourusername', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yourusername', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:hello@yehtetaung.dev', icon: 'mail' },
  ],
};
