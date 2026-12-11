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
  { id: 'contact', label: 'Contact' },
];

const sectionIds = ['hero', ...navLinks.map((link) => link.id)];

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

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

  // Shadow မပါဘဲ blur + saturate + translucent tint သက်သက်နဲ့ iPhone Glass UI
  const glassStyle = isScrolled
    ? {
        background:
          theme === 'dark'
            ? 'linear-gradient(180deg, rgba(24, 24, 28, 0.42) 0%, rgba(16, 16, 20, 0.28) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.18) 100%)',
        backdropFilter: 'blur(22px) saturate(180%)',
        WebkitBackdropFilter: 'blur(22px) saturate(180%)',
      }
    : undefined;

  return (
    <>
      <header
        style={glassStyle}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'w-full border-b border-white/25'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <Container>
          <nav className="flex h-16 items-center justify-between" aria-label="Primary navigation">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-expanded={drawerOpen}
                aria-controls="editorial-nav-drawer"
                aria-label="Open navigation menu"
                className={`inline-flex items-center gap-2 rounded-[5px] border px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isScrolled
                    ? theme === 'dark'
                      ? 'border-white/20 bg-white/10 text-white hover:border-white/35 hover:bg-white/15'
                      : 'border-white/45 bg-white/20 text-black hover:border-white/70 hover:bg-white/30'
                    : 'border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10'
                }`}
              >
                <Menu className="h-4 w-4" />
                <span>Menu</span>
              </button>

              <a
                href="#hero"
                className={`font-display text-2xl font-black uppercase tracking-wider transition-colors ${
                  isScrolled
                    ? theme === 'dark'
                      ? 'text-white'
                      : 'text-black'
                    : 'text-white'
                }`}
              >
                {profile.brandMark}
              </a>
            </div>

            <ul className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                const scrolledTextColor = theme === 'dark' ? 'text-white' : 'text-black';
                const scrolledMutedColor =
                  theme === 'dark'
                    ? 'text-white/75 hover:text-white'
                    : 'text-black/75 hover:text-black';

                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`font-heading text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-150 ${
                        isActive
                          ? `${isScrolled ? scrolledTextColor : 'text-white'} underline decoration-2 underline-offset-4`
                          : isScrolled
                            ? scrolledMutedColor
                            : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2.5">
              <ThemeToggle
                theme={theme}
                onToggle={onToggleTheme}
                className={
                  isScrolled
                    ? theme === 'dark'
                      ? '!border-white/20 !bg-white/10 !text-white hover:!bg-white/15 hover:!text-white'
                      : '!border-white/45 !bg-white/20 !text-black hover:!bg-white/30 hover:!text-black'
                    : '!border-white/25 !bg-transparent !text-white hover:!bg-white/10 hover:!text-white'
                }
              />
              <Button
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                className={`hidden sm:inline-flex ${
                  isScrolled
                    ? theme === 'dark'
                      ? '!border-white/25 !bg-white/10 !text-white hover:!border-white/40 hover:!bg-white/15'
                      : '!border-white/50 !bg-white/20 !text-black hover:!border-white/75 hover:!bg-white/30'
                    : '!border-white/30 !bg-transparent !text-white hover:!border-white/50 hover:!bg-white/10'
                }`}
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
            className="flex h-full w-full max-w-xs flex-col justify-between p-8 text-white"
            style={{ background: 'var(--bg-drawer)' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-black uppercase tracking-wider text-white">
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
                    className="block font-display text-4xl font-black uppercase tracking-wide text-white transition-transform hover:translate-x-2 hover:text-[var(--accent-primary)]"
                  >
                    Home
                  </a>
                </li>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className="block font-display text-4xl font-black uppercase tracking-wide text-white transition-transform hover:translate-x-2 hover:text-[var(--accent-primary)]"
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