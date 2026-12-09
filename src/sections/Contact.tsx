import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { profile } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="04 / Contact"
          title="Let's Work Together"
          watermark="CONTACT"
          subtitle="Open to frontend developer roles, technical interviews, and product collaborations."
        />

        <Card className="relative overflow-hidden p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-[3px] w-full"
            style={{ background: 'var(--africa-stripe)' }}
          />
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Looking for a React &amp; TypeScript developer who cares about clean architecture and
                editorial-grade UI polish? Reach out directly via email or connect on LinkedIn and
                GitHub.
              </p>
              <p className="mt-3 font-mono text-sm font-medium text-[var(--accent-primary)]">
                {profile.email}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href={`mailto:${profile.email}`} variant="primary" size="md">
                <Mail className="h-4 w-4" />
                Send Email
              </Button>
              <Button type="button" onClick={handleCopyEmail} variant="secondary" size="md">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy Email'}
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
