import React, { useEffect, useRef } from 'react';
import type { Event } from "../types/event"
import EventCard from './EventCard';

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
  const pausedRef = useRef(false);

  const loopEvents = [...events, ...events];

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const step = () => {
      if (!pausedRef.current) {
        el.scrollLeft += SPEED;
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleSelect = (event: Event) => {
    pausedRef.current = true;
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
                  pausedRef.current = true;
                  carouselRef.current?.scrollBy({ left: -360, behavior: 'smooth' });
                }}
                aria-label="Anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-surface text-text-primary transition-colors hover:border-mint-neon hover:text-mint-neon"
              >
                ←
              </button>
              <button
                onClick={() => {
                  pausedRef.current = true;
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
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          {loopEvents.map((event, index) => (
            <div
              key={`${event.id}-${index}`}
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
