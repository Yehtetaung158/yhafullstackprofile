import { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import {
  experienceHighlights,
  type ExperienceHighlightAccent,
} from '../data/experience';

const BRAND_LETTERS = ['Y', 'H', 'A', 'U', 'N', 'G', '.', 'D', 'E', 'V'];

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const experienceAccentClasses: Record<
  ExperienceHighlightAccent,
  { border: string; text: string; dot: string }
> = {
  green: {
    border: 'border-l-[#0f5132]',
    text: 'text-[#0f5132]',
    dot: 'bg-[#0f5132]',
  },
  yellow: {
    border: 'border-l-[#111208]',
    text: 'text-[#111208]',
    dot: 'bg-[#111208]',
  },
  red: {
    border: 'border-l-[#842029]',
    text: 'text-[#842029]',
    dot: 'bg-[#842029]',
  },
};

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const experiencePanelRef = useRef<HTMLDivElement>(null);
  const [selectedExperienceId, setSelectedExperienceId] = useState(
    experienceHighlights[0]?.id ?? ''
  );
  const selectedExperience = experienceHighlights.find(
    (item) => item.id === selectedExperienceId
  );

  useEffect(() => {
    let frameId = 0;

    const updateAnimation = () => {
      const sectionEl = sectionRef.current;
      const containerEl = containerRef.current;
      if (!sectionEl || !containerEl) return;

      const rect = sectionEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const stickyHeight = Math.max(viewportHeight, 1);
      const stickyTravel = Math.max(rect.height - stickyHeight, 1);

      const animationStartTop = viewportHeight * 0.65;
      const animationEndTop = -stickyTravel;
      const progress = clamp(
        (animationStartTop - rect.top) / Math.max(animationStartTop - animationEndTop, 1),
        0,
        1
      );

      // 1) စာသား စပေါ်ကတည်းက solid (opacity: 1) နဲ့ ဝင်လာပြီး ကြီးလာမယ်
      const enterProgress = easeOutCubic(clamp(progress / 0.65, 0, 1));
      const baseTranslateX = 32 * (1 - enterProgress) - 8 * clamp((progress - 0.35) / 0.45, 0, 1);
      const baseScale = 0.55 + Math.pow(enterProgress, 1.4) * 5.2;

      containerEl.style.opacity = '1';
      containerEl.style.transform = `translate3d(calc(-50% + ${baseTranslateX.toFixed(2)}vw), -50%, 0) scale(${baseScale.toFixed(3)})`;

      // 2) စာလုံးတွေ တစ်ခုနဲ့တစ်ခု ကြီးလာပြီး ကပ်သွားမယ်
      const centerIndex = (BRAND_LETTERS.length - 1) / 2;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;

        const staggerOffset = Math.abs(idx - centerIndex) * 0.035;
        const localGrow = easeOutCubic(
          clamp((progress - (0.45 + staggerOffset)) / 0.42, 0, 1)
        );

        const mergeProgress = easeOutCubic(clamp((progress - 0.52) / 0.36, 0, 1));
        const distanceFromCenter = idx - centerIndex;
        const closeShiftVw = -distanceFromCenter * mergeProgress * 4.2;

        const letterScale = 1 + localGrow * 2.6;
        el.style.opacity = '1';
        el.style.transform = `translate3d(${closeShiftVw.toFixed(2)}vw, 0, 0) scale(${letterScale.toFixed(3)})`;
      });

      // 3) Brand reveal နောက်ဆုံးမှာ experience section ပေါ်လာမယ်
      const panelProgress = easeOutCubic(clamp((progress - 0.8) / 0.2, 0, 1));
      if (experiencePanelRef.current) {
        const panelReady = panelProgress > 0.9;
        experiencePanelRef.current.style.opacity = panelProgress.toFixed(3);
        experiencePanelRef.current.style.transform =
          `translate3d(0, ${(1 - panelProgress) * 20}px, 0)`;
        experiencePanelRef.current.style.pointerEvents = panelReady ? 'auto' : 'none';
        experiencePanelRef.current.setAttribute('aria-hidden', String(!panelReady));
        experiencePanelRef.current.toggleAttribute('inert', !panelReady);
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateAnimation);
    };

    updateAnimation();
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
      className="relative z-20 min-h-[calc(280vh-4rem)] lg:min-h-[calc(350vh-4rem)]"
    >
      <span
        id="skills"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-px w-px scroll-mt-20 lg:top-[65vh] lg:scroll-mt-16"
      />

      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[var(--projects-accent)]">
        {/* Background Photo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <img
            src="/images/profile/animation_girl.jpg"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-[center_38%]"
          />
        </div>

        {/* Solid Letters growing & closing in toward each other */}
        <h2
          ref={containerRef}
          aria-label={BRAND_LETTERS.join('')}
          style={{
            opacity: 1,
            transform: 'translate3d(calc(-50% + 32vw), -50%, 0) scale(0.55)',
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex items-center whitespace-nowrap font-display text-[clamp(2.5rem,11vw,10rem)] font-black uppercase leading-none tracking-[0.04em] text-[var(--projects-accent)] will-change-transform"
        >
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              ref={(node) => {
                letterRefs.current[idx] = node;
              }}
              style={{ opacity: 1 }}
              className="inline-block origin-center will-change-transform"
            >
              {char}
            </span>
          ))}
        </h2>

        {/* Clean flat editorial layout on main section background */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 mx-auto w-full max-w-6xl -translate-y-1/2 px-6 sm:px-10 lg:px-14">
          <div
            ref={experiencePanelRef}
            role="region"
            aria-labelledby="skills-experience-title"
            aria-hidden="true"
            style={{
              opacity: 0,
              transform: 'translate3d(0, 20px, 0)',
              pointerEvents: 'none',
            }}
            className="pointer-events-auto max-h-[calc(100vh-4rem)] overflow-y-auto text-[#111208] will-change-transform"
          >
            <header className="flex items-end justify-between gap-4 border-b border-black/15 pb-4 sm:pb-5">
              <div>
                {/* <p className="font-heading text-[10px] font-bold uppercase tracking-[0.28em] text-black/65 sm:text-xs">
                  Selected Work &amp; Experience
                </p> */}
                <h2
                  id="skills-experience-title"
                  className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-tight text-[#111208] sm:text-3xl"
                >
                  Experience
                </h2>
              </div>
              {/* <span className="font-mono text-xs text-black/65">
                {String(experienceHighlights.length).padStart(2, '0')} roles
              </span> */}
            </header>

            <div className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <div
                role="group"
                aria-label="Experience list"
                className="border-b border-black/15 md:border-r md:border-b-0"
              >
                {experienceHighlights.map((item, index) => {
                  const isSelected = selectedExperienceId === item.id;
                  const accent = experienceAccentClasses[item.accent];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      aria-controls="skills-experience-detail"
                      onClick={() => setSelectedExperienceId(item.id)}
                      className={`group flex w-full items-center justify-between gap-3 border-b border-black/15 border-l-2 px-2 py-3.5 text-left transition-colors last:border-b-0 sm:px-4 sm:py-4 cursor-pointer ${
                        isSelected
                          ? `${accent.border} bg-black/5`
                          : 'border-l-transparent hover:bg-black/[0.03]'
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-black/60 sm:text-[10px]">
                          {String(index + 1).padStart(2, '0')} / {item.company}
                        </span>
                        <span
                          className={`mt-1 block font-heading text-xs font-bold leading-snug sm:text-sm ${
                            isSelected ? accent.text : 'text-[#111208]'
                          }`}
                        >
                          {item.role}
                        </span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isSelected
                            ? `${accent.text} translate-x-0.5`
                            : 'text-black/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {selectedExperience && (
                <article
                  id="skills-experience-detail"
                  aria-live="polite"
                  className="flex min-h-56 flex-col justify-center py-5 md:px-7 lg:px-9"
                >
                  <p
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.22em] ${experienceAccentClasses[selectedExperience.accent].text}`}
                  >
                    {selectedExperience.company}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-extrabold leading-tight text-[#111208] sm:text-2xl">
                    {selectedExperience.role}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-black/80 sm:text-base">
                    {selectedExperience.summary}
                  </p>
                  {selectedExperience.details.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-black/80">
                      {selectedExperience.details.map((detail) => (
                        <li key={detail} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${experienceAccentClasses[selectedExperience.accent].dot}`}
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {selectedExperience.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-black/20 px-3 py-1 font-mono text-[10px] text-[#111208]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}