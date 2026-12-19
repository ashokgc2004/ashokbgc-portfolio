import type { ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}

/**
 * Reusable Modern Bento Grid card with subtle border, backdrop, and hover elevation.
 */
export function BentoCard({
  children,
  className = '',
  highlight = false,
}: BentoCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
        highlight
          ? 'border-emerald-500/30 bg-gradient-to-br from-zinc-900/95 via-zinc-900/90 to-emerald-950/30 hover:border-emerald-400/50'
          : 'border-zinc-800/90 bg-zinc-900/70 hover:border-zinc-700/90 hover:bg-zinc-900/90'
      } ${className}`}
    >
      {children}
    </div>
  );
}
