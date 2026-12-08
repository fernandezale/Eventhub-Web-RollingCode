import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Event } from '../types/event';
import EventCard from './EventCard';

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

  const loopEvents = [...events, ...events];
  const SPEED = 0.6;

  const animate = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;

    if (!isPaused) {
      el.scrollLeft += SPEED;
      const half = el.scrollWidth / 2;
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half;
      }
    }
    rafRef.current = requestAnimationFrame(animate);
  }, [isPaused]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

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
            <div className="hidden gap-2 sm:flex">
              <button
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
            <a
              href="/eventos"
              className="rounded-full border border-border-subtle bg-bg-surface px-5 py-2.5 text-sm font-semibold text-mint-neon transition-colors hover:bg-bg-elevated"
            >
              Ver todos
            </a>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="no-scrollbar flex gap-6 overflow-x-hidden select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {loopEvents.map((event, index) => (
            <div
              key={`${event.id}-${index}`}
              // Ancho fijo
              className="w-[260px] shrink-0 sm:w-[280px] lg:w-[300px]"
            >
              <EventCard event={event} onClick={handleSelect} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};