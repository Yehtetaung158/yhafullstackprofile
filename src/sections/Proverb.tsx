import { Quote } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { proverb } from '../data/proverb';

export function Proverb() {
  return (
    <section
      id="proverb"
      aria-labelledby="proverb-title"
      className="sticky top-0 z-0 flex min-h-screen items-center border-y border-[var(--border-subtle)] bg-white py-24 text-center md:py-32"
    >
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center">
          <span
            aria-hidden="true"
            className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--on-accent)]"
          >
            <Quote className="h-7 w-7" />
          </span>
          <p className="font-heading text-sm font-semibold tracking-[0.12em] text-[var(--bg-footer)] sm:text-base">
            {proverb.label}
          </p>
          <h2
            id="proverb-title"
            className="mt-5 text-[clamp(2.25rem,7vw,5rem)] font-black leading-[1.2] tracking-tight text-[var(--bg-footer)]"
          >
            {proverb.text}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--bg-footer)] sm:text-lg">
            {proverb.explanation}
          </p>
        </div>
      </Container>
    </section>
  );
}
