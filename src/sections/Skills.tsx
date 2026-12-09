import { useEffect, useRef, useState } from 'react';
import { Container } from '../components/layout/Container';
import { Card } from '../components/ui/Card';
import { skillTiles, type SkillAccent, type SkillTile } from '../data/skills';

const ORIGIN_X = 50;
const ORIGIN_Y = 88;

const accentTileStyles: Record<SkillAccent, string> = {
  pink: 'border-[var(--accent-primary)]/70 hover:border-[var(--accent-primary)]',
  cyan: 'border-[var(--accent-cyan)]/70 hover:border-[var(--accent-cyan)]',
  coral: 'border-[var(--accent-coral)]/70 hover:border-[var(--accent-coral)]',
  neutral: 'border-[var(--border-subtle)] hover:border-[var(--accent-primary)]',
};

const accentDotColors: Record<SkillAccent, string> = {
  pink: 'bg-[var(--accent-primary)]',
  cyan: 'bg-[var(--accent-cyan)]',
  coral: 'bg-[var(--accent-coral)]',
  neutral: 'bg-[var(--text-secondary)]',
};

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function Skills() {
  const [activeTile, setActiveTile] = useState<SkillTile>(
    () => skillTiles.find((t) => t.id === 'react') ?? skillTiles[0]
  );
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyTileState = (progress: number) => {
      const eased = easeOutCubic(progress);
      const opacity = Math.min(progress * 1.45, 1);
      const scale = 0.35 + 0.65 * eased;

      if (contentRef.current) {
        contentRef.current.style.opacity = opacity.toFixed(3);
        contentRef.current.style.pointerEvents = opacity < 0.15 ? 'none' : '';
      }

      skillTiles.forEach((tile, index) => {
        const el = tileRefs.current[index];
        if (!el) return;
        const currentX = ORIGIN_X + (tile.xPercent - ORIGIN_X) * eased;
        const currentY = ORIGIN_Y + (tile.yPercent - ORIGIN_Y) * eased;
        el.style.left = `${currentX.toFixed(2)}%`;
        el.style.top = `${currentY.toFixed(2)}%`;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate(-50%, -50%) rotate(${tile.tiltDeg}deg) scale(${scale.toFixed(4)})`;
      });
    };

    if (prefersReducedMotion) {
      applyTileState(1);
      return;
    }

    let frameId = 0;

    const updateFromScroll = () => {
      if (window.innerWidth < 1024) {
        applyTileState(1);
        return;
      }

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const navbarHeight = 64;
      const splitPx = Math.max(window.innerHeight * 0.65, 1);
      const rect = sectionEl.getBoundingClientRect();
      const progress = Math.min(Math.max((navbarHeight - rect.top) / splitPx, 0), 1);

      applyTileState(progress);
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
      className="relative py-16 md:py-24 lg:py-0 lg:min-h-[175vh]"
    >
      {/* Anchor positioned right where Projects finishes splitting */}
      <span
        id="skills"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px scroll-mt-20 lg:top-[65vh] lg:scroll-mt-16"
      />

      <div className="lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:justify-center">
        <div ref={contentRef}>
          <Container>
          <div className="flex flex-col items-center text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent-primary)]">
              02 / Tech Stack
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Skills &amp; Tools
            </h2>
          </div>

          {/* Desktop Constellation Canvas matching wireframe 2 */}
          <div
            className="relative mx-auto mt-2 hidden h-[min(460px,56vh)] w-full max-w-[920px] select-none lg:block"
            aria-label="Interactive skills constellation"
          >
            {skillTiles.map((tile, index) => {
              const isSelected = activeTile.id === tile.id;

              return (
                <button
                  key={tile.id}
                  ref={(el) => {
                    tileRefs.current[index] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveTile(tile)}
                  onFocus={() => setActiveTile(tile)}
                  onClick={() => setActiveTile(tile)}
                  aria-label={`${tile.name} — ${tile.category}`}
                  aria-pressed={isSelected}
                  style={{
                    width: `${tile.width}px`,
                    height: `${tile.height}px`,
                    left: `${tile.xPercent}%`,
                    top: `${tile.yPercent}%`,
                    transform: `translate(-50%, -50%) rotate(${tile.tiltDeg}deg)`,
                  }}
                  className={`group absolute flex items-center justify-center rounded-[16px] border-2 bg-[var(--bg-secondary)] shadow-sm transition-colors duration-200 cursor-pointer ${
                    accentTileStyles[tile.accent]
                  } ${
                    isSelected
                      ? 'z-30 ring-2 ring-[var(--accent-primary)]/40 bg-[var(--bg-tertiary)]'
                      : 'z-10'
                  }`}
                >
                  <div
                    style={{ transform: `rotate(${-tile.tiltDeg}deg)` }}
                    className="flex flex-col items-center justify-center px-2 text-center"
                  >
                    <span
                      className={`mb-1 h-1.5 w-1.5 rounded-full ${accentDotColors[tile.accent]}`}
                      aria-hidden="true"
                    />
                    <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                      {tile.shortLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active skill caption bar (Desktop) */}
          <div className="mx-auto mt-2 hidden max-w-xl items-center justify-center gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-2 text-center lg:flex">
            <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[var(--accent-primary)]">
              {activeTile.name}
            </span>
            <span className="text-xs text-[var(--text-muted)]">·</span>
            <span className="text-xs text-[var(--text-secondary)]">{activeTile.summary}</span>
          </div>

          {/* Mobile & Tablet Grid (< lg) */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
            {skillTiles.map((tile) => (
              <Card key={tile.id} className="p-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${accentDotColors[tile.accent]}`}
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-extrabold uppercase tracking-tight">
                    {tile.name}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {tile.category}
                </p>
              </Card>
            ))}
          </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
