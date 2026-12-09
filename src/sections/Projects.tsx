import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Github } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

interface ArcGeometry {
  x: number;
  y: number;
  widthClass: string;
  height: number;
  scale: number;
  zIndex: number;
}

const ARC_SLOTS: Record<number, ArcGeometry> = {
  [-2]: { x: 175, y: -214, widthClass: 'w-[162px] xl:w-[180px]', height: 78, scale: 0.84, zIndex: 10 },
  [-1]: { x: 72, y: -134, widthClass: 'w-[198px] xl:w-[218px]', height: 100, scale: 0.92, zIndex: 20 },
  [0]: { x: 0, y: 0, widthClass: 'w-[264px] xl:w-[300px]', height: 156, scale: 1, zIndex: 30 },
  [1]: { x: 72, y: 134, widthClass: 'w-[198px] xl:w-[218px]', height: 100, scale: 0.92, zIndex: 20 },
  [2]: { x: 175, y: 214, widthClass: 'w-[162px] xl:w-[180px]', height: 78, scale: 0.84, zIndex: 10 },
};

const CYCLE_VH_PER_ITEM = 40;
const SPLIT_EXIT_VH = 65;

function getSignedOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  if (total === 2) return index === activeIndex ? 0 : 1;
  const half = Math.floor(total / 2);
  let diff = (index - activeIndex + total) % total;
  if (diff > half) diff -= total;
  return Math.max(-2, Math.min(2, diff));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.thumbnail) {
    return (
      <img
        src={project.thumbnail}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    );
  }

  if (project.previewVariant === 'storefront') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-3.5 text-[var(--text-primary)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-[var(--accent-primary)]">
            STORE // UI
          </span>
          <span className="rounded-full bg-[var(--accent-cyan)]/20 px-2 py-0.5 font-mono text-[9px] text-[var(--accent-cyan)]">
            IN STOCK
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2"
            >
              <div className="mb-1.5 h-5 rounded bg-[var(--accent-coral)]/25" />
              <div className="h-1.5 w-3/4 rounded bg-[var(--text-muted)]/40" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-[var(--accent-primary)]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-primary)] p-3.5 text-[var(--text-primary)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-widest text-[var(--accent-cyan)]">
          TELEMETRY // LIVE
        </span>
        <span className="font-display text-lg font-black text-[var(--accent-primary)]">24°C</span>
      </div>
      <svg viewBox="0 0 200 56" className="h-12 w-full" aria-hidden="true">
        <path
          d="M0 44 Q 35 18, 70 30 T 140 16 T 200 24"
          fill="none"
          stroke="var(--accent-cyan)"
          strokeWidth="2.5"
        />
        <path
          d="M0 48 Q 40 34, 85 38 T 155 28 T 200 34"
          fill="none"
          stroke="var(--accent-coral)"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      </svg>
    </div>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const leftWingRef = useRef<HTMLDivElement>(null);
  const rightWingRef = useRef<HTMLDivElement>(null);
  const lastScrollIndexRef = useRef(0);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const safeActiveIndex = Math.min(activeIndex, Math.max(filteredProjects.length - 1, 0));
  const activeProject = filteredProjects[safeActiveIndex] ?? projects[0];
  const cycleVh = Math.max(filteredProjects.length - 1, 0) * CYCLE_VH_PER_ITEM;
  const runwayStyle = {
    '--projects-runway': `calc(100vh - 4rem + ${cycleVh + SPLIT_EXIT_VH}vh)`,
  } as CSSProperties;

  const handleCategoryChange = (category: 'All' | ProjectCategory) => {
    setSelectedCategory(category);
    setActiveIndex(0);
    lastScrollIndexRef.current = 0;
  };

  const stepActive = (delta: number) => {
    if (filteredProjects.length <= 1) return;
    setActiveIndex((prev) => (prev + delta + filteredProjects.length) % filteredProjects.length);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frameId = 0;

    const resetWings = () => {
      if (leftWingRef.current) {
        leftWingRef.current.style.transform = '';
        leftWingRef.current.style.opacity = '';
      }
      if (rightWingRef.current) {
        rightWingRef.current.style.transform = '';
        rightWingRef.current.style.opacity = '';
      }
      if (stickyRef.current) {
        stickyRef.current.style.pointerEvents = '';
      }
    };

    const updateFromScroll = () => {
      if (window.innerWidth < 1024) {
        resetWings();
        return;
      }

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const navbarHeight = 64;
      const rect = sectionEl.getBoundingClientRect();
      const stickyViewportHeight = Math.max(window.innerHeight - navbarHeight, 1);
      const totalTravel = Math.max(rect.height - stickyViewportHeight, 1);
      const scrolledPx = Math.min(Math.max(navbarHeight - rect.top, 0), totalTravel);

      const cyclePx = (cycleVh / 100) * window.innerHeight;
      const splitPx = Math.max(totalTravel - cyclePx, 1);

      if (filteredProjects.length > 1 && cyclePx > 0) {
        const cycleProgress = Math.min(scrolledPx / cyclePx, 1);
        const nextScrollIndex = Math.round(cycleProgress * (filteredProjects.length - 1));

        if (nextScrollIndex !== lastScrollIndexRef.current) {
          lastScrollIndexRef.current = nextScrollIndex;
          setActiveIndex(nextScrollIndex);
        }
      }

      const rawSplit = scrolledPx > cyclePx ? Math.min((scrolledPx - cyclePx) / splitPx, 1) : 0;
      const eased = easeOutCubic(rawSplit);
      const wingOpacity = rawSplit <= 0.25 ? 1 : Math.max(1 - (rawSplit - 0.25) / 0.47, 0);
      const scale = 1 - eased * 0.22;
      const translateY = -(eased * 110);
      const translateX = eased * 62;
      const rotateDeg = eased * 26;

      if (leftWingRef.current) {
        leftWingRef.current.style.transform =
          rawSplit > 0
            ? `translate3d(-${translateX.toFixed(2)}vw, ${translateY.toFixed(1)}px, 0) rotate(-${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`
            : '';
        leftWingRef.current.style.opacity = wingOpacity.toFixed(3);
      }

      if (rightWingRef.current) {
        rightWingRef.current.style.transform =
          rawSplit > 0
            ? `translate3d(${translateX.toFixed(2)}vw, ${translateY.toFixed(1)}px, 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`
            : '';
        rightWingRef.current.style.opacity = wingOpacity.toFixed(3);
      }

      if (stickyRef.current) {
        stickyRef.current.style.pointerEvents = wingOpacity < 0.15 ? 'none' : '';
      }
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
  }, [filteredProjects.length, cycleVh]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={runwayStyle}
      className="scroll-mt-16 py-16 md:py-20 lg:py-0 lg:min-h-[var(--projects-runway)]"
    >
      <div
        ref={stickyRef}
        className="lg:sticky lg:top-16 lg:z-20 lg:flex lg:h-[calc(100vh-4rem)] lg:items-center lg:overflow-hidden"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Desktop Left Wing: 5-card C-curve arc */}
            <div
              ref={leftWingRef}
              className="hidden origin-center will-change-transform lg:col-span-6 lg:block"
            >
              <div
                className="relative h-[515px] w-full select-none"
                aria-label="Featured projects curved showcase"
              >
                {filteredProjects.map((project, index) => {
                  const offset = getSignedOffset(
                    index,
                    safeActiveIndex,
                    filteredProjects.length
                  );
                  const slot = ARC_SLOTS[offset] ?? ARC_SLOTS[0];
                  const isFocused = offset === 0;

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Select ${project.title}`}
                      aria-pressed={isFocused}
                      className={`group absolute top-1/2 left-0 overflow-hidden rounded-[16px] text-left transition-all duration-500 ease-out cursor-pointer ${
                        slot.widthClass
                      } ${
                        isFocused
                          ? 'border-2 border-[var(--accent-primary)] shadow-xl'
                          : 'border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/70'
                      }`}
                      style={{
                        height: `${slot.height}px`,
                        zIndex: slot.zIndex,
                        transform: `translate3d(${slot.x}px, calc(-50% + ${slot.y}px), 0) scale(${slot.scale})`,
                      }}
                    >
                      <ProjectVisual project={project} />
                      <div
                        className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3"
                        style={{
                          background:
                            'linear-gradient(180deg, transparent 0%, var(--card-scrim) 100%)',
                        }}
                      >
                        <span
                          className={`truncate font-heading font-bold uppercase tracking-tight text-white ${
                            isFocused ? 'text-sm' : 'text-[11px]'
                          }`}
                        >
                          {project.title}
                        </span>
                        {isFocused && (
                          <span className="shrink-0 rounded-[4px] bg-[var(--accent-primary)] px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase text-[var(--on-accent)]">
                            {project.category}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Wing: Borderless stationary content panel */}
            <div
              ref={rightWingRef}
              className="origin-center will-change-transform lg:col-span-6"
            >
              <div className="py-2 lg:pl-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-primary)]">
                      01 / Featured Work
                    </p>
                    <h2 className="mt-1.5 font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                      Projects
                    </h2>
                  </div>

                  {filteredProjects.length > 1 && (
                    <div className="hidden items-center gap-1.5 lg:flex">
                      <button
                        type="button"
                        onClick={() => stepActive(-1)}
                        aria-label="Previous project"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <span className="px-1.5 font-mono text-xs text-[var(--text-muted)]">
                        0{safeActiveIndex + 1}/0{filteredProjects.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepActive(1)}
                        aria-label="Next project"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  High-impact frontend builds showcasing architecture, state management, and
                  responsive precision.
                </p>

                <div
                  className="mt-5 flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Filter projects by category"
                >
                  {projectCategories.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleCategoryChange(category)}
                        className={`rounded-[5px] border px-3.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent-navy)] hover:bg-[var(--accent-navy)] hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Focused project details (Desktop) */}
                {activeProject && (
                  <div className="mt-6 hidden border-t border-[var(--border-subtle)] pt-5 lg:block">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xl font-extrabold uppercase tracking-tight">
                        {activeProject.title}
                      </h3>
                      <Badge variant="accent">{activeProject.category}</Badge>
                    </div>

                    <p className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
                      {activeProject.tagline}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {activeProject.description}
                    </p>

                    <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {activeProject.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeProject.techStack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </Button>
                      <Button
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="sm"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile stacked cards (< lg) */}
            <div className="grid gap-5 md:grid-cols-2 lg:hidden">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="group flex flex-col justify-between p-5">
                  <div>
                    <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                      <ProjectVisual project={project} />
                      <span className="absolute top-3 right-3 rounded-[5px] bg-[var(--accent-primary)] px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-widest text-[var(--on-accent)]">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-extrabold uppercase tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent-primary)]">
                      {project.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="sm"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </Button>
                    <Button
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
