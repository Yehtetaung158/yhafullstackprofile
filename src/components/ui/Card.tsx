import type { ReactNode } from 'react';

interface CardProps {
  variant?: 'default' | 'glass';
  children: ReactNode;
  className?: string;
}

export function Card({ variant = 'default', children, className = '' }: CardProps) {
  const surface =
    variant === 'glass'
      ? 'bg-[var(--bg-glass)] backdrop-blur-md'
      : 'bg-[var(--bg-secondary)]';

  return (
    <div
      className={`rounded-[10px] border border-[var(--border-subtle)] ${surface} transition-all duration-200 ease-out hover:border-[var(--accent-primary)]/60 ${className}`}
    >
      {children}
    </div>
  );
}
