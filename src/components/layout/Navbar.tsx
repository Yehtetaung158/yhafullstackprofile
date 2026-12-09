import { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import type { Theme } from '../../hooks/useTheme';
import { Button } from '../ui/Button';
import { Container } from './Container';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = ['hero', ...navLinks.map((link) => link.id)];

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div
          aria-hidden="true"
          className="h-[2px] w-full"
          style={{ background: 'var(--africa-stripe)' }}
        />
        <Container>
          <nav className="flex h-16 items-center justify-between" aria-label="Primary navigation">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-expanded={drawerOpen}
                aria-controls="editorial-nav-drawer"
                aria-label="Open navigation menu"
                className="inline-flex items-center gap-2 rounded-[5px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <Menu className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Menu</span>
              </button>

              <a
                href="#hero"
                className="text-africa-gradient font-display text-2xl font-black uppercase tracking-wider"
              >
                {profile.brandMark}
              </a>
            </div>

            <ul className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link, idx) => {
                const isActive = activeId === link.id;
                const inactiveColors = [
                  'text-[var(--text-green-soft)] hover:text-[var(--accent-primary)]',
                  'text-[var(--text-yellow-soft)] hover:text-[var(--accent-coral)]',
                  'text-[var(--text-red-soft)] hover:text-[var(--accent-primary)]',
                ];
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`font-heading text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-150 ${
                        isActive
                          ? 'text-[var(--accent-primary)] underline decoration-2 underline-offset-4'
                          : inactiveColors[idx % inactiveColors.length]
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2.5">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <Button
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex"
              >
                <FileDown className="h-3.5 w-3.5" />
                Resume
              </Button>
            </div>
          </nav>
        </Container>
      </header>

      {drawerOpen && (
        <div
          id="editorial-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex"
        >
          <div
            className="flex h-full w-full max-w-xs flex-col justify-between p-8 text-white shadow-2xl"
            style={{ background: 'var(--bg-drawer)' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-black uppercase tracking-wider text-white drop-shadow-xs">
                  {profile.brandMark}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] bg-black/25 text-white transition-colors hover:bg-black/45 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-12 space-y-4">
                <li>
                  <a
                    href="#hero"
                    onClick={() => setDrawerOpen(false)}
                    className="block font-display text-4xl font-black uppercase tracking-wide text-white drop-shadow-xs transition-transform hover:translate-x-2 hover:text-[var(--accent-primary)]"
                  >
                    Home
                  </a>
                </li>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className="block font-display text-4xl font-black uppercase tracking-wide text-white drop-shadow-xs transition-transform hover:translate-x-2 hover:text-[var(--accent-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 border-t border-white/15 pt-6">
              <Button
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setDrawerOpen(false)}
              >
                <FileDown className="h-4 w-4" />
                Download CV
              </Button>
              <p className="font-mono text-xs text-white/70">{profile.email}</p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Dismiss navigation backdrop"
            onClick={() => setDrawerOpen(false)}
            className="flex-1 bg-black/60 backdrop-blur-xs cursor-pointer"
          />
        </div>
      )}
    </>
  );
}
