import { Container } from '../components/layout/Container';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { experiences } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="04 / Experience"
          title="Career & Craft"
          watermark="CAREER"
          subtitle="Hands-on frontend development building responsive, production-minded web interfaces."
        />

        <div className="space-y-6">
          {experiences.map((item) => (
            <Card key={item.id} className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-heading text-xl font-extrabold uppercase tracking-tight">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {item.company} · {item.location}
                  </p>
                </div>
                <span className="inline-block w-fit rounded-[5px] bg-[var(--accent-primary)] px-3 py-1 font-mono text-xs font-bold text-[var(--on-accent)]">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
