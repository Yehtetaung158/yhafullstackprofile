interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  watermark?: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, watermark, subtitle }: SectionHeadingProps) {
  return (
    <div className="relative mb-12 max-w-3xl">
      {watermark && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 left-0 select-none font-display text-7xl font-black uppercase leading-none tracking-wider text-stroke-muted opacity-40 sm:text-9xl"
        >
          {watermark}
        </span>
      )}
      <div className="relative z-10">
        {eyebrow && (
          <p className="mb-2 font-heading text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent-cyan)]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-africa-gradient font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-yellow-soft)]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
