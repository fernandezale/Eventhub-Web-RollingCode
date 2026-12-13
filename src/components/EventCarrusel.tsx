import React, { useEffect, useRef, useState } from 'react';
import type { Event } from "../types/event"
import EventCard from './EventCard';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SPEED = 0.6;

interface EventsCarouselProps {
  events: Event[];
  title?: string;
  subtitle?: string;
  onSelectEvent?: (event: Event) => void;
}

export const EventsCarousel: React.FC<EventsCarouselProps> = ({
  events,
  title = 'Próximos eventos',
  subtitle = 'Fiestas, festivales y shows de música electrónica. Elegí tu próxima fecha y comprá tu entrada.',
  onSelectEvent,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  const autoplay = !isPaused && !isHovered && !isFocused && !reduceMotion;
  const loopEvents = reduceMotion ? events : [...events, ...events];

  useEffect(() => {
    const el = carouselRef.current;
    if (!el || !autoplay) return;

    let loopWidth = 0;
    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      loopWidth = first ? first.offsetWidth + gap : el.scrollWidth / 2;
    };
    measure();

    const observer = new ResizeObserver(measure);
    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }

    const step = () => {
      if (loopWidth > 0) {
        el.scrollLeft += SPEED;
        if (el.scrollLeft >= loopWidth) {
          el.scrollLeft -= loopWidth;
        }
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [autoplay]);

  const handleSelect = (event: Event) => {
    setIsPaused(true);
    onSelectEvent?.(event);
  };

  return (
    <section id="eventos" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-base text-text-muted">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  carouselRef.current?.scrollBy({ left: -360, behavior: 'smooth' });
                }}
                aria-label="Anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-surface text-text-primary transition-colors hover:border-mint-neon hover:text-mint-neon"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  carouselRef.current?.scrollBy({ left: 360, behavior: 'smooth' });
                }}
                aria-label="Siguiente"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-surface text-text-primary transition-colors hover:border-mint-neon hover:text-mint-neon"
              >
                →
              </button>
            </div>

            <button
              type="button"
              disabled
              title="La grilla de eventos está en proceso"
              className="cursor-not-allowed rounded-full border border-border-subtle bg-bg-surface px-5 py-2.5 text-sm font-semibold text-mint-neon opacity-50"
            >
              Ver todos
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="no-scrollbar flex gap-6 overflow-x-auto overscroll-x-contain select-none"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(false);
          }}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={() => setIsFocused(false)}
          onPointerDown={() => setIsPaused(true)}
          onWheel={() => setIsPaused(true)}
          onTouchStart={() => setIsPaused(true)}
        >
          {loopEvents.map((event, index) => (
            <div
              key={`${event.id}-${index}`}
              inert={index >= events.length}
              // Ancho fijo
              className="w-65 shrink-0 sm:w-70 lg:w-75"
            >
              <EventCard event={event} onClick={handleSelect} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
