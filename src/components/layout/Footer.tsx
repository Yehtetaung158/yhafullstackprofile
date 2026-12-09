import { profile } from '../../data/profile';
import { Container } from './Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-footer)] py-10 text-white">
      <Container className="flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-heading font-semibold tracking-wide text-white">
            Copyright © {year} · {profile.fullName}
          </p>
          <p className="mt-1 text-white/60">
            Frontend-only React &amp; TypeScript Portfolio · Inspired by editorial athletic design
          </p>
        </div>
        <div className="flex items-center gap-6 font-heading font-semibold uppercase tracking-wider">
          {profile.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-white/80 transition-colors hover:text-[var(--accent-primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
