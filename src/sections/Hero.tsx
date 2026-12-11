import { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  Atom,
  Boxes,
  Braces,
  Code2,
  Database,
  FileDown,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  PanelsTopLeft,
  Pause,
  Palette,
  Play,
  Wind,
  Zap,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { Container } from '../components/layout/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { profile, type SocialLink } from '../data/profile';
import { skillTiles } from '../data/skills';
import type { Theme } from '../hooks/useTheme';

const skillIcons: Record<string, LucideIcon> = {
  html: Code2,
  javascript: Braces,
  react: Atom,
  git: GitBranch,
  css: Palette,
  tailwind: Wind,
  typescript: Braces,
  figma: PanelsTopLeft,
  vite: Zap,
  zustand: Boxes,
  'rest-api': Database,
  github: Github,
  wcag: Accessibility,
};

function renderSocialIcon(icon: SocialLink['icon']) {
  switch (icon) {
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'mail':
      return <Mail className="h-4 w-4" />;
  }
}

export function Hero({ theme }: { theme: Theme }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [marqueePlaying, setMarqueePlaying] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      setMarqueePlaying(false);
    };

    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => motionPreference.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frameId = 0;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const height = el.offsetHeight || window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
      setScrollProgress(progress);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const contentOpacity = 1 - scrollProgress * 0.65;
  const contentScale = 1 - scrollProgress * 0.04;

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{ background: 'var(--bg-footer)' }}
      className="relative overflow-hidden pt-28 pb-0 md:flex md:min-h-screen md:flex-col md:justify-center md:pb-0"
    >
      {/* Portrait backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={profile.heroImages[theme]}
          alt=""
          className="h-full w-full object-cover object-[74%_12%] opacity-60 brightness-90 contrast-105 sm:opacity-75 lg:opacity-85 transition-transform duration-150 ease-out"
          style={{ transform: `scale(${1 + scrollProgress * 0.05})` }}
        />
      </div>

      <Container className="relative z-10 will-change-transform">
        <div
          className="transition-opacity duration-75"
          style={{
            opacity: contentOpacity,
            transform: `scale(${contentScale})`,
            transformOrigin: 'center top',
          }}
        >
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <Badge
                variant="default"
                className="mb-5 !border-white/30 !bg-black/60 !text-white"
              >
                <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                {profile.availabilityStatus}
              </Badge>

              <p className="font-heading text-xs font-semibold uppercase tracking-[0.42em] text-white sm:text-sm">
                {profile.spacedFirstName}
              </p>

              <h1 className="mt-2 font-display text-[clamp(3.25rem,8vw,6.25rem)] font-black uppercase leading-[0.88] tracking-tight">
                <span className="text-white">FRONTEND</span>{' '}
                <span className="block text-white">{profile.heroSurnameOrRole}</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
                {profile.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  href="#projects"
                  variant="primary"
                  size="lg"
                  className="!border !border-white/40 !bg-black/60 !text-white !shadow-none hover:!border-white hover:!bg-white/15"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                  className="!border-white/40 !bg-black/60 !text-white hover:!border-white"
                >
                  <FileDown className="h-4 w-4" />
                  Download CV
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {profile.socialLinks.map((link) => {
                  const isExternal = link.href.startsWith('http');
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={link.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] border border-white/30 bg-black/60 text-white transition-colors duration-150 hover:border-white hover:bg-white/15"
                    >
                      {renderSocialIcon(link.icon)}
                    </a>
                  );
                })}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none hidden select-none lg:block lg:text-right"
            >
              <span className="font-display text-[11rem] font-black leading-none text-white/15">
                {profile.heroWatermark}
              </span>
            </div>
          </div>

        </div>
      </Container>

      <div
        className="hero-skill-marquee relative z-10 mt-10 flex items-center gap-4 border-y border-white/30 bg-white/65 px-4 py-5 text-black backdrop-blur-xl md:mt-auto"
        role="region"
        aria-label="Skills and technologies"
      >
        {prefersReducedMotion && (
          <button
            type="button"
            aria-label={marqueePlaying ? 'Pause skills marquee' : 'Play skills marquee'}
            aria-pressed={marqueePlaying}
            onClick={() => setMarqueePlaying((playing) => !playing)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/25 text-black transition-colors hover:bg-black/10"
          >
            {marqueePlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
        <div className="hero-skill-marquee-viewport">
          <div
            className={`hero-skill-marquee-track ${
              prefersReducedMotion && marqueePlaying ? 'is-playing' : ''
            }`}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="hero-skill-marquee-group" aria-hidden={copy === 1}>
                {skillTiles.map((skill) => {
                  const Icon = skillIcons[skill.id];
                  return (
                    <span
                      key={skill.id}
                      className="inline-flex shrink-0 items-center gap-3 text-black/80"
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                      <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-black sm:text-sm">
                        {skill.name}
                      </span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
