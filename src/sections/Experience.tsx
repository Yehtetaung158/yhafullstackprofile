import { useEffect, useRef } from 'react';
import { Container } from '../components/layout/Container';
import { Badge } from '../components/ui/Badge';
import { experiences, type ExperienceAccent } from '../data/experience';

const accentCardMap: Record<
  ExperienceAccent,
  {
    border: string;
    badgeBg: string;
    roleColor: string;
  }
> = {
  green: {
    border: 'border-[var(--accent-cyan)] bg-[var(--bg-secondary)]',
    badgeBg: 'bg-[var(--accent-cyan)] text-[var(--on-accent)]',
    roleColor: 'text-[var(--accent-cyan)]',
  },
  yellow: {
    border: 'border-[var(--accent-primary)] bg-[var(--bg-secondary)]',
    badgeBg: 'bg-[var(--accent-primary)] text-[var(--on-accent)]',
    roleColor: 'text-[var(--accent-primary)]',
  },
  red: {
    border: 'border-[var(--accent-coral)] bg-[var(--bg-secondary)]',
    badgeBg: 'bg-[var(--accent-coral)] text-[var(--on-accent)]',
    roleColor: 'text-[var(--accent-coral)]',
  },
};

const tallStaggerClasses = [
  'lg:mt-4 lg:min-h-[370px]',
  'lg:-mt-2 lg:min-h-[370px]',
  'lg:mt-1 lg:min-h-[405px]',
];

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applySequence = (scrolledPx: number, gatePx: number, stepPx: number, showAll: boolean) => {
      if (showAll) {
        if (contentRef.current) {
          contentRef.current.style.opacity = '1';
          contentRef.current.style.pointerEvents = '';
        }
        if (headerRef.current) {
          headerRef.current.style.opacity = '1';
          headerRef.current.style.transform = '';
        }
        cardRefs.current.forEach((el) => {
          if (!el) return;
          el.style.opacity = '1';
          el.style.transform = '';
          el.style.pointerEvents = '';
        });
        return;
      }

      const afterGatePx = Math.max(scrolledPx - gatePx, 0);
      const headerProgress = Math.min(afterGatePx / Math.max(stepPx * 0.45, 1), 1);

      if (contentRef.current) {
        const anyVisible = afterGatePx > 0;
        contentRef.current.style.opacity = anyVisible ? '1' : '0';
        contentRef.current.style.pointerEvents = anyVisible ? '' : 'none';
      }

      if (headerRef.current) {
        const easedHeader = easeOutCubic(headerProgress);
        headerRef.current.style.opacity = Math.min(headerProgress * 1.4, 1).toFixed(3);
        headerRef.current.style.transform =
          headerProgress >= 0.999 ? '' : `translate3d(0, ${(24 * (1 - easedHeader)).toFixed(1)}px, 0)`;
      }

      cardRefs.current.forEach((el, index) => {
        if (!el) return;
        const cardStart = index * stepPx;
        const cardProgress = Math.min(Math.max((afterGatePx - cardStart) / stepPx, 0), 1);
        const eased = easeOutCubic(cardProgress);
        const opacity = Math.min(cardProgress * 1.5, 1);

        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity < 0.12 ? 'none' : '';

        if (cardProgress >= 0.999) {
          el.style.transform = '';
          return;
        }

        const inv = 1 - eased;
        const scale = 0.88 + 0.12 * eased;
        if (index === 0) {
          el.style.transform = `translate3d(${(-82 * inv).toFixed(1)}px, ${(185 * inv).toFixed(1)}px, 0) rotate(${(-7 * inv).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        } else if (index === 1) {
          el.style.transform = `translate3d(0px, ${(225 * inv).toFixed(1)}px, 0) scale(${(0.9 + 0.1 * eased).toFixed(4)})`;
        } else {
          el.style.transform = `translate3d(${(82 * inv).toFixed(1)}px, ${(185 * inv).toFixed(1)}px, 0) rotate(${(7 * inv).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        }
      });
    };

    if (prefersReducedMotion) {
      applySequence(0, 0, 1, true);
      return;
    }

    let frameId = 0;

    const updateFromScroll = () => {
      if (window.innerWidth < 1024) {
        applySequence(0, 0, 1, true);
        return;
      }

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const navbarHeight = 64;
      const gatePx = window.innerHeight * 0.65;
      const stepPx = Math.max(window.innerHeight * 0.5, 1);
      const rect = sectionEl.getBoundingClientRect();
      const scrolledPx = Math.max(navbarHeight - rect.top, 0);

      applySequence(scrolledPx, gatePx, stepPx, false);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-16 md:py-24 lg:py-0 lg:min-h-[calc(495vh-4rem)]"
    >
      {/* Anchor positioned right after Skills finishes disappearing */}
      <span
        id="experience"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px scroll-mt-20 lg:top-[75vh] lg:scroll-mt-16"
      />

      <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-3">
        <div ref={contentRef}>
          <Container>
            <div ref={headerRef} className="mb-5 flex flex-col items-center text-center will-change-transform">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent-primary)]">
                03 / Experience
              </p>
              <h2 className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                Career &amp; Craft
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
              {experiences.map((item, index) => {
                const palette = accentCardMap[item.accent];
                const tallClass = tallStaggerClasses[index % tallStaggerClasses.length];

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`flex will-change-transform ${tallClass}`}
                  >
                    <article
                      className={`flex w-full flex-col justify-between rounded-[22px] border-2 p-5 shadow-md transition-transform duration-200 hover:-translate-y-1 ${palette.border}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-block rounded-[5px] px-2.5 py-1 font-mono text-[11px] font-bold ${palette.badgeBg}`}
                          >
                            {item.period}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {item.location}
                          </span>
                        </div>

                        <h3
                          className={`mt-4 font-heading text-lg font-extrabold uppercase tracking-tight sm:text-xl ${palette.roleColor}`}
                        >
                          {item.role}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                          {item.company}
                        </p>

                        <ul className="mt-3.5 list-disc space-y-2 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.highlights.map((highlight, idx) => (
                            <li key={idx}>{highlight}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                        {item.tech.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
