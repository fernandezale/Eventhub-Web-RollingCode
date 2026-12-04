import React, { useRef } from 'react';
import { EventItem } from '../types/event';
import { EventCard } from './EventCard';

interface EventsCarouselProps {
  events: EventItem[];
  title?: string;
  subtitle?: string;
  onSelectEvent?: (event: EventItem) => void;
}

export const EventsCarousel: React.FC<EventsCarouselProps> = ({
  events,
  title = 'Próximos eventos',
  subtitle = 'Fiestas, festivales y shows de música electrónica. Elegí tu próxima fecha y comprá tu entrada.',
  onSelectEvent,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const scrollAmount = 360;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="eventos" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header de sección */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-base text-text-muted">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Flechas de control */}
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => scrollCarousel('left')}
                aria-label="Anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-surface text-text-primary transition-colors hover:border-mint-neon hover:text-mint-neon"
              >
                ←
              </button>
              <button
                onClick={() => scrollCarousel('right')}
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

        {/* Contenedor deslizable */}
        <div
          ref={carouselRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelectEvent={onSelectEvent}
            />
          ))}
        </div>
      </div>
    </section>
  );
};