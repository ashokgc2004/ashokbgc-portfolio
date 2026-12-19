import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ProjectMockup } from './ProjectMockup';

export interface ProjectItem {
  id: string;
  mockup: string;
  title: string;
  badge: string;
  category: string;
  summary: string;
  highlights: string[];
  tags: string[];
  liveUrl: string;
  repoUrl: string;
}

interface ProjectSliderProps {
  items: ProjectItem[];
}

/**
 * Ultra-smooth 60fps GSAP-powered draggable & swipeable project carousel.
 */
export function ProjectSlider({ items }: ProjectSliderProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Drag physics refs
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const lastXRef = useRef(0);
  const velocityRef = useRef(0);

  const getStepWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 420;
    const firstCard = track.children[0] as HTMLElement;
    return firstCard.getBoundingClientRect().width;
  }, []);

  const getMaxOffset = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return 0;
    return Math.max(0, track.scrollWidth - viewport.clientWidth);
  }, []);

  const animateToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, items.length - 1));
      const step = getStepWidth();
      const maxOffset = getMaxOffset();
      const targetX = -Math.min(clamped * step, maxOffset);

      setActiveIndex(clamped);
      currentOffsetRef.current = targetX;

      if (trackRef.current) {
        gsap.to(trackRef.current, {
          x: targetX,
          duration: 0.72,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    },
    [getMaxOffset, getStepWidth, items.length],
  );

  // Keep alignment clean on window resize
  useEffect(() => {
    const onResize = () => animateToIndex(activeIndex);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, animateToIndex]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;

    if (trackRef.current) {
      gsap.killTweensOf(trackRef.current);
      const currentX = Number(gsap.getProperty(trackRef.current, 'x')) || 0;
      startOffsetRef.current = currentX;
      currentOffsetRef.current = currentX;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;

    const dx = e.clientX - startXRef.current;
    velocityRef.current = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;

    const maxOffset = getMaxOffset();
    let nextX = startOffsetRef.current + dx;

    // Soft elastic resistance at the edges
    if (nextX > 0) {
      nextX = nextX * 0.25;
    } else if (nextX < -maxOffset) {
      nextX = -maxOffset + (nextX + maxOffset) * 0.25;
    }

    currentOffsetRef.current = nextX;
    gsap.set(trackRef.current, { x: nextX });
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const step = getStepWidth();
    const projectedX = currentOffsetRef.current + velocityRef.current * 8;
    const targetIndex = Math.round(-projectedX / step);
    animateToIndex(targetIndex);
  };

  return (
    <div>
      {/* Slider Header & Controls */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <MoveHorizontal className="h-3.5 w-3.5" />
            Interactive Showcase
          </span>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Featured Work & Systems
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 font-mono text-xs text-zinc-400 sm:inline-flex">
            Drag or Click
          </span>
          <span className="font-mono text-xs text-zinc-400">
            <strong className="text-white">
              {String(activeIndex + 1).padStart(2, '0')}
            </strong>{' '}
            / {String(items.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => animateToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-emerald-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => animateToIndex(activeIndex + 1)}
              disabled={activeIndex === items.length - 1}
              aria-label="Next project"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-emerald-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Draggable Track */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="cursor-grab touch-pan-y overflow-hidden rounded-3xl select-none active:cursor-grabbing"
      >
        <div ref={trackRef} className="flex will-change-transform">
          {items.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => {
                if (Math.abs(velocityRef.current) < 2) animateToIndex(idx);
              }}
              className="w-[88%] shrink-0 pr-4 sm:w-[70%] lg:w-[48%]"
            >
              <article
                className={`flex h-full flex-col justify-between rounded-3xl border p-5 transition-colors duration-300 ${
                  idx === activeIndex
                    ? 'border-emerald-500/35 bg-zinc-900/95'
                    : 'border-zinc-800/90 bg-zinc-900/75 hover:border-zinc-700'
                }`}
              >
                <div>
                  <ProjectMockup type={project.mockup} />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {project.badge}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition hover:text-white"
                      >
                        Visit
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-zinc-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400 ring-1 ring-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => animateToIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? 'w-7 bg-emerald-400'
                : 'w-2 bg-zinc-700 hover:bg-zinc-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
