import { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { profile, type SocialLink } from '../data/profile';
import type { Theme } from '../hooks/useTheme';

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
      style={{ background: 'var(--bg-hero-africa)' }}
      className="relative overflow-hidden pt-10 pb-14 md:sticky md:top-16 md:z-0 md:flex md:min-h-[calc(100vh-4rem)] md:flex-col md:justify-center md:pt-12 md:pb-16"
    >
      {/* Atmospheric portrait backdrop + Africa radial glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={profile.heroImages[theme]}
          alt=""
          className="h-full w-full object-cover object-[74%_12%] opacity-60 brightness-105 contrast-105 sm:opacity-80 lg:opacity-95 transition-transform duration-150 ease-out"
          style={{ transform: `scale(${1 + scrollProgress * 0.05})` }}
        />
        <div
          className={`absolute inset-0 opacity-75 ${
            theme === 'dark' ? 'mix-blend-screen' : 'mix-blend-multiply'
          }`}
          style={{ background: 'var(--hero-glow)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, var(--bg-primary) 0%, var(--hero-scrim-mid) 36%, var(--hero-scrim-end) 72%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, transparent 74%, var(--bg-primary) 100%)',
          }}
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
              <Badge variant="cyan" className="mb-5">
                {profile.availabilityStatus}
              </Badge>

              <p className="font-heading text-xs font-semibold uppercase tracking-[0.42em] text-[var(--text-green-soft)] sm:text-sm">
                {profile.spacedFirstName}
              </p>

              <h1 className="mt-2 font-display text-[clamp(3.25rem,8vw,6.25rem)] font-black uppercase leading-[0.88] tracking-tight">
                <span className="text-africa-gradient">FRONTEND</span>{' '}
                <span className="block text-[var(--accent-primary)]">
                  {profile.heroSurnameOrRole}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-yellow-soft)] sm:text-lg">
                {profile.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button href="#projects" variant="primary" size="lg">
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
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
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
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
              <span className="font-display text-[11rem] font-black leading-none text-stroke-coral opacity-30">
                {profile.heroWatermark}
              </span>
            </div>
          </div>

          {/* 3-card spotlight strip */}
          <div className="mt-12 grid gap-5 md:grid-cols-3 md:items-center">
            {profile.spotlightCards.map((card, idx) => {
              const badgeColors = [
                'bg-[var(--accent-cyan)]',
                'bg-[var(--accent-primary)]',
                'bg-[var(--accent-coral)]',
              ];
              const tagColors = [
                'text-[var(--accent-cyan)]',
                'text-[var(--accent-primary)]',
                'text-[var(--accent-coral)]',
              ];

              const cardBorderColors = [
                'border-[var(--accent-cyan)]/60',
                'border-[var(--accent-primary)]/85 shadow-xl md:scale-[1.04]',
                'border-[var(--accent-coral)]/60',
              ];

              const titleColors = [
                'text-[var(--text-green-soft)]',
                'text-[var(--accent-primary)]',
                'text-[var(--text-red-soft)]',
              ];

              return (
                <Card
                  key={card.id}
                  variant="glass"
                  className={`relative p-5 text-center ${cardBorderColors[idx % cardBorderColors.length]}`}
                >
                  <div
                    className={`mx-auto -mt-9 mb-3 w-26 rounded-[5px] px-3 py-1.5 text-[var(--on-accent)] shadow-md ${badgeColors[idx % badgeColors.length]
                      }`}
                  >
                    <p className="font-display text-3xl font-black leading-none text-[var(--on-accent)]">
                      {card.dayOrCode}
                    </p>
                    <p className="mt-0.5 font-heading text-[10px] font-extrabold uppercase tracking-widest opacity-85">
                      {card.subLabel}
                    </p>
                  </div>

                  <p
                    className={`font-heading text-xs font-bold uppercase tracking-[0.22em] ${tagColors[idx % tagColors.length]
                      }`}
                  >
                    {card.tag}
                  </p>
                  <h2
                    className={`mt-1.5 font-heading text-lg font-extrabold uppercase tracking-tight ${titleColors[idx % titleColors.length]
                      }`}
                  >
                    {card.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--text-yellow-soft)]">
                    {card.subtitle}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-[var(--text-green-soft)]">
                    {card.meta}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
