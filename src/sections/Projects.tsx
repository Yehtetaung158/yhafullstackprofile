import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Container } from '../components/layout/Container';
import { projects, type ProjectItem } from '../data/projects';

const CYCLE_VH_PER_ITEM = 40;
const SPLIT_EXIT_VH = 65;

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.thumbnail) {
    return (
      <img
        src={project.thumbnail}
        alt={`${project.title} project preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  if (project.previewVariant === 'storefront') {
    return (
      <div className="flex h-full w-full flex-col gap-5 bg-[var(--bg-primary)] p-6 text-[var(--text-primary)]">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <span className="font-heading text-sm font-bold uppercase tracking-wider">
            Storefront
          </span>
          <span className="rounded-full bg-[var(--projects-accent)] px-3 py-1 font-mono text-xs font-bold text-black">
            IN STOCK
          </span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="flex flex-col justify-end rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3"
            >
              <div className="mb-auto aspect-square rounded-md bg-[var(--projects-accent)]/70" />
              <div className="mt-3 h-2 w-3/4 rounded bg-[var(--text-muted)]/50" />
              <div className="mt-2 h-2 w-1/2 rounded bg-[var(--text-muted)]/30" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col gap-5 bg-[var(--bg-primary)] p-6 text-[var(--text-primary)]">
      <div className="flex items-center justify-between">
        <span className="font-heading text-sm font-bold uppercase tracking-wider">
          Live telemetry
        </span>
        <span className="font-display text-3xl font-black text-[var(--projects-accent)]">24°C</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {['Humidity', 'Wind', 'Pressure'].map((metric) => (
          <div
            key={metric}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3"
          >
            <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {metric}
            </span>
            <div className="mt-3 h-2 w-3/4 rounded bg-[var(--projects-accent)]" />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 400 180" className="min-h-0 flex-1 w-full" aria-hidden="true">
        <path
          d="M0 140 Q 55 65, 110 112 T 220 70 T 315 95 T 400 45"
          fill="none"
          stroke="var(--projects-accent)"
          strokeWidth="6"
        />
        <path
          d="M0 160 Q 70 122, 130 140 T 250 110 T 400 120"
          fill="none"
          stroke="var(--accent-cyan)"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const lastScrollIndexRef = useRef(0);

  const safeActiveIndex = Math.min(activeIndex, Math.max(projects.length - 1, 0));
  const activeProject = projects[safeActiveIndex] ?? projects[0];
  const cycleVh = Math.max(projects.length - 1, 0) * CYCLE_VH_PER_ITEM;
  const runwayStyle = {
    '--projects-runway': `calc(100vh - 4rem + ${cycleVh + SPLIT_EXIT_VH}vh)`,
  } as CSSProperties;

  useEffect(() => {
    let frameId = 0;

    const updateFromScroll = () => {
      if (window.innerWidth < 1024) return;

      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const navbarHeight = 64;
      const rect = sectionEl.getBoundingClientRect();
      const scrolledPx = Math.max(navbarHeight - rect.top, 0);
      const cyclePx = (cycleVh / 100) * window.innerHeight;

      if (projects.length > 1 && cyclePx > 0) {
        const cycleProgress = Math.min(scrolledPx / cyclePx, 1);
        const nextScrollIndex = Math.round(cycleProgress * (projects.length - 1));

        if (nextScrollIndex !== lastScrollIndexRef.current) {
          lastScrollIndexRef.current = nextScrollIndex;
          setActiveIndex(nextScrollIndex);
        }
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
  }, [cycleVh]);

  if (!activeProject) return null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={runwayStyle}
      className="min-h-screen scroll-mt-16 bg-[var(--projects-accent)] py-16 md:py-20 lg:bg-transparent lg:py-0 lg:min-h-[var(--projects-runway)]"
    >
      <div
        aria-hidden="true"
        className="projects-grid-background pointer-events-none hidden lg:sticky lg:top-0 lg:z-0 lg:-mb-[100vh] lg:block lg:h-screen lg:bg-[var(--projects-accent)]"
      />
      <div
        className="relative z-0 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:items-center lg:overflow-hidden"
      >
        <Container className="lg:h-full">
          <div
            className="grid gap-10 py-10 md:py-12 lg:h-full lg:w-full lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-0"
          >
            <div className="lg:col-span-6">
              <div
                role="group"
                aria-label="Choose a project"
                className="mb-9 flex items-center gap-2 md:mb-12"
              >
                {projects.map((project, index) => {
                  const isActive = index === safeActiveIndex;
                  return (
                    <button
                      key={project.id}
                      id={`project-tab-${project.id}`}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`Show ${project.title}`}
                      onClick={() => {
                        lastScrollIndexRef.current = index;
                        setActiveIndex(index);
                      }}
                      className="flex h-10 cursor-pointer items-center rounded-full focus-visible:outline-[var(--bg-footer)]"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? 'w-16 bg-[var(--bg-footer)]' : 'w-5 bg-[var(--bg-footer)]/25'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div
                id="project-panel"
                aria-labelledby={`project-tab-${activeProject.id}`}
                className="max-w-xl"
              >
                <h2
                  id="project-title"
                  className="text-[clamp(2.8rem,5.4vw,5.2rem)] font-black leading-[0.94] tracking-tight text-[var(--bg-footer)]"
                >
                  {activeProject.title}
                </h2>
                <p className="mt-6 text-base leading-relaxed text-[var(--bg-footer)]/80 sm:text-lg">
                  {activeProject.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-[16px] border border-[var(--bg-footer)]/20 bg-[var(--bg-footer)] shadow-lg">
                <div className="aspect-[16/10] w-full">
                  <ProjectPreview project={activeProject} />
                </div>
              </div>
              <div
                role="list"
                aria-label="Project technologies"
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {activeProject.techStack.map((technology) => (
                  <span
                    key={technology}
                    role="listitem"
                    className="flex min-h-11 items-center justify-center border border-[var(--bg-footer)]/25 bg-[var(--bg-footer)]/5 px-2 py-2 text-center font-mono text-[10px] font-semibold uppercase tracking-wide text-[var(--bg-footer)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
