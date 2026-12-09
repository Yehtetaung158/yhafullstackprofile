import { profile } from '../../data/profile';
import { Container } from './Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--bg-footer)] py-10 text-white">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[3px] w-full"
        style={{ background: 'var(--africa-stripe)' }}
      />
      <Container className="flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-africa-gradient font-heading font-bold tracking-wide">
            Copyright © {year} · {profile.fullName}
          </p>
          <p className="mt-1 text-[var(--text-green-soft)]">
            Frontend-only React &amp; TypeScript Portfolio · Africa Edition
          </p>
        </div>
        <div className="flex items-center gap-6 font-heading font-semibold uppercase tracking-wider">
          {profile.socialLinks.map((link, idx) => {
            const linkColors = [
              'text-[var(--text-green-soft)] hover:text-[var(--accent-primary)]',
              'text-[var(--accent-primary)] hover:text-[var(--accent-coral)]',
              'text-[var(--text-red-soft)] hover:text-[var(--accent-primary)]',
            ];
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`transition-colors ${linkColors[idx % linkColors.length]}`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </Container>
    </footer>
  );
}
