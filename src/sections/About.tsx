import { Container } from '../components/layout/Container';
import { Card } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { profile } from '../data/profile';

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-20 md:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="03 / About"
          title={profile.aboutTitle}
          watermark="BRAND"
          subtitle={`${profile.location} — Precision in every component, clarity in every pixel.`}
        />

        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="space-y-6 md:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {profile.aboutHighlights.map((item, idx) => (
                <Card key={item.label} className="p-5">
                  <p
                    className={`font-heading text-xs font-bold uppercase tracking-[0.2em] ${
                      idx === 1
                        ? 'text-[var(--accent-cyan)]'
                        : idx === 2
                          ? 'text-[var(--accent-coral)]'
                          : 'text-[var(--accent-primary)]'
                    }`}
                  >
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <Card className="group overflow-hidden p-2">
              <div className="aspect-[4/3] overflow-hidden rounded-[8px]">
                <img
                  src={profile.aboutImage}
                  alt="Minimalist developer workspace with dark mechanical keyboard and laptop"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
