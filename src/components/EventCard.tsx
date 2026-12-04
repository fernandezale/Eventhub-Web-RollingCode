import React from 'react';
import { EventItem } from '../types/Event';

interface EventCardProps {
  event: EventItem;
  onSelectEvent?: (event: EventItem) => void;
}
export const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent }) => {
  return (
    <article className="group relative w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-blue sm:w-[340px]">
        
      {/* Imagen Flyer */}
      <div className="relative aspect-square w-full overflow-hidden bg-bg-elevated">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent opacity-90" />

        {/* Badge Fecha */}
        <div className="absolute top-3.5 left-3.5 flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-bg-base/90 px-3 py-1.5 backdrop-blur-md">
          <span className="text-[10px] font-bold tracking-wider text-mint-neon uppercase">
            {event.month}
          </span>
          <span className="text-lg leading-none font-black text-text-primary">
            {event.day}
          </span>
        </div>

        {/* Tag opcional */}
        {event.tag && (
          <span className="absolute top-3.5 right-3.5 rounded-full bg-violet-deep/90 px-3 py-1 text-[10px] font-bold tracking-wider text-text-primary uppercase backdrop-blur-md">
            {event.tag}
          </span>
        )}
      </div>

      {/* Info Card */}
      <div className="p-5">
        <h3 className="line-clamp-2 min-h-[3.25rem] text-base font-extrabold tracking-tight text-text-primary transition-colors group-hover:text-mint-neon">
          {event.title}
        </h3>
        <p className="mt-2 text-xs font-medium text-text-muted">
          {event.venue} · <span className="text-sky-cerulean">{event.city}</span>
        </p>

        <button
          onClick={() => onSelectEvent?.(event)}
          className="mt-4 w-full rounded-xl border border-border-subtle bg-bg-elevated py-2.5 text-xs font-bold tracking-wide text-text-primary uppercase transition-all group-hover:border-mint-neon group-hover:bg-mint-neon group-hover:text-bg-base"
        >
          Comprar entrada
        </button>
      </div>
    </article>
  );
};