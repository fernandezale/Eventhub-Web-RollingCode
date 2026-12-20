import type { Event } from "../types/event"

export type EventCardProps = {
  event: Event
  onClick?: (event: Event) => void
}

const EventCard = ({ event, onClick }: EventCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onClick?.(event)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface text-left transition-colors hover:border-aqua-light/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
    >
      <div className="aspect-video w-full overflow-hidden bg-bg-elevated">
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>
      <div className="min-w-0 flex-1 p-2.5 sm:p-3">
        <h3 className="truncate text-xs font-semibold text-text-primary sm:text-sm">
          {event.title}
        </h3>
        <p className="mt-0.5 truncate text-xs text-text-muted">{event.location}</p>
      </div>
    </button>
  )
}

export default EventCard
