import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}

/**
 * Interactive Bento Card with cursor-following radial spotlight glow (Osmo / Details.so inspired).
 */
export function SpotlightCard({
  children,
  className = '',
  highlight = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-3xl border transition-colors duration-300 ${
        highlight
          ? 'border-emerald-500/30 bg-gradient-to-br from-zinc-900/95 via-zinc-900/90 to-emerald-950/35 hover:border-emerald-400/50'
          : 'border-zinc-800/90 bg-zinc-900/75 hover:border-zinc-700'
      } ${className}`}
    >
      {/* Dynamic cursor spotlight overlay */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, ${
            highlight ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255, 255, 255, 0.065)'
          }, transparent 42%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
