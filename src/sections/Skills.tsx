import { useEffect, useRef, useState } from 'react';
import { Container } from '../components/layout/Container';
import { Card } from '../components/ui/Card';
import { skillTiles, type SkillAccent, type SkillTile } from '../data/skills';

const ORIGIN_X = 50;
const ORIGIN_Y = 88;

const accentTileStyles: Record<SkillAccent, string> = {
  pink: 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 hover:bg-[var(--accent-primary)]/22',
  cyan: 'border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/14 hover:bg-[var(--accent-cyan)]/25',
  coral: 'border-[var(--accent-coral)] bg-[var(--accent-coral)]/14 hover:bg-[var(--accent-coral)]/25',
  neutral: 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)]',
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
  const headerRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyTileState = (enterProgress: number, exitProgress: number) => {
      const easedEnter = easeOutCubic(enterProgress);
      const easedExit = easeOutCubic(exitProgress);
      const enterOpacity = Math.min(enterProgress * 1.45, 1);
      const exitOpacity = exitProgress <= 0.25 ? 1 : Math.max(1 - (exitProgress - 0.25) / 0.55, 0);
      const overallOpacity = enterOpacity * exitOpacity;

      if (contentRef.current) {
        contentRef.current.style.opacity = enterOpacity.toFixed(3);
        contentRef.current.style.pointerEvents = overallOpacity < 0.12 ? 'none' : '';
      }

      const chromeOpacity = Math.max(1 - exitProgress * 2.4, 0);
      const chromeShiftY = -(easedExit * 48);

      if (headerRef.current) {
        headerRef.current.style.opacity = chromeOpacity.toFixed(3);
        headerRef.current.style.transform =
          exitProgress > 0 ? `translate3d(0, ${chromeShiftY.toFixed(1)}px, 0)` : '';
      }

      if (captionRef.current) {
        captionRef.current.style.opacity = chromeOpacity.toFixed(3);
        captionRef.current.style.transform =
          exitProgress > 0 ? `translate3d(0, ${chromeShiftY.toFixed(1)}px, 0)` : '';
      }

      const enterScale = 0.35 + 0.65 * easedEnter;

      skillTiles.forEach((tile, index) => {
        const el = tileRefs.current[index];
        if (!el) return;

        const baseX = ORIGIN_X + (tile.xPercent - ORIGIN_X) * easedEnter;
        const baseY = ORIGIN_Y + (tile.yPercent - ORIGIN_Y) * easedEnter;

        const dirX = tile.xPercent < 50 ? -1 : 1;
        const spreadFactor = Math.abs(tile.xPercent - 50) / 40 + 0.4;
        const scatterX = dirX * (26 + spreadFactor * 30) * easedExit;
        const scatterY = -(28 + (100 - tile.yPercent) * 0.42) * easedExit;
        const currentX = baseX + scatterX;
        const currentY = baseY + scatterY;
        const currentRot = tile.tiltDeg + dirX * 26 * easedExit;
        const currentScale = enterScale * (1 - easedExit * 0.24);

        el.style.left = `${currentX.toFixed(2)}%`;
        el.style.top = `${currentY.toFixed(2)}%`;
        el.style.opacity = overallOpacity.toFixed(3);
        el.style.transform = `translate(-50%, -50%) rotate(${currentRot.toFixed(1)}deg) scale(${currentScale.toFixed(4)})`;
      });
    };

    if (prefersReducedMotion) {
      applyTileState(1, 0);
      return;
    }

    let frameId = 0;

    const updateFromScroll = () => {
      if (window.innerWidth < 1024) {
        applyTileState(1, 0);
        return;
      }

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const navbarHeight = 64;
      const enterPx = Math.max(window.innerHeight * 0.65, 1);
      const dwellPx = window.innerHeight * 0.45;
      const exitPx = Math.max(window.innerHeight * 0.65, 1);

      const rect = sectionEl.getBoundingClientRect();
      const scrolledPx = Math.max(navbarHeight - rect.top, 0);

      const enterProgress = Math.min(scrolledPx / enterPx, 1);
      const exitStartPx = enterPx + dwellPx;
      const exitProgress =
        scrolledPx > exitStartPx ? Math.min((scrolledPx - exitStartPx) / exitPx, 1) : 0;

      applyTileState(enterProgress, exitProgress);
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
      className="relative z-20 py-16 md:py-24 lg:py-0 lg:min-h-[calc(275vh-4rem)]"
    >
      {/* Anchor positioned right where Projects finishes splitting */}
      <span
        id="skills"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px scroll-mt-20 lg:top-[65vh] lg:scroll-mt-16"
      />

      <div className="lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div ref={contentRef}>
          <Container>
            <div ref={headerRef} className="flex flex-col items-center text-center will-change-transform">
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
                    className={`group absolute flex items-center justify-center rounded-[16px] border-2 shadow-sm transition-colors duration-200 cursor-pointer ${accentTileStyles[tile.accent]
                      } ${isSelected
                        ? 'z-30 ring-2 ring-[var(--accent-primary)]/60'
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
            <div
              ref={captionRef}
              className="mx-auto mt-2 hidden max-w-xl items-center justify-center gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-2 text-center will-change-transform lg:flex"
            >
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
