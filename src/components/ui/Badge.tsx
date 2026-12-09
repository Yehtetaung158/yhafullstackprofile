import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'accent' | 'cyan';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  const base =
    'inline-flex items-center gap-2 rounded-[5px] px-3 py-1 text-xs font-mono tracking-wide border transition-colors duration-150';

  const styleMap = {
    default:
      'bg-[var(--bg-tertiary)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
    accent:
      'bg-[var(--accent-primary)]/15 border-[var(--accent-primary)]/40 text-[var(--accent-primary)]',
    cyan: 'bg-[var(--accent-cyan)]/15 border-[var(--accent-cyan)]/40 text-[var(--accent-cyan)]',
  };

  return (
    <span className={`${base} ${styleMap[variant]} ${className}`}>
      {variant !== 'default' && (
        <span
          className={`h-2 w-2 rounded-full ${
            variant === 'cyan' ? 'bg-[var(--accent-cyan)]' : 'bg-[var(--accent-primary)]'
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
