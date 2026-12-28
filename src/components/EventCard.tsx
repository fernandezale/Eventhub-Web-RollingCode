import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Calendar03Icon,
  Clock01Icon,
  Location01Icon,
} from '@hugeicons/core-free-icons'
import type { Event } from '../types/event'
import {
  formatEventDay,
  formatEventTime,
  formatPrice,
  getEventStatus,
  statusLabel,
} from '../utils/eventFormatters'
import SpotlightCard from './reactbits/SpotlightCard'
import { cn, spotlightCardStyle } from './ui'

export type EventCardProps = {
  event: Event
  onClick?: (event: Event) => void
}

const statusTone = {
  disponible: 'border-mint-accent/35 bg-ink/85 text-mint-accent',
  agotado: 'border-line bg-ink/85 text-muted',
  cancelado: 'border-danger/35 bg-ink/85 text-danger',
}

const EventCard = ({ event, onClick }: EventCardProps) => {
  const status = getEventStatus(event)

  return (
    <SpotlightCard
      theme="dark"
      spotlightColor="#56cfe1"
      intensity={0.12}
      borderGlow={0.65}
      spotlightSize={300}
      softness={0.8}
      proximity={120}
      className="h-full! rounded-2xl! p-0!"
      style={spotlightCardStyle}
    >
      <button
        type="button"
        onClick={() => onClick?.(event)}
        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-surface text-left"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-elevated">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm text-muted">
              Sin imagen
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="rounded-full border border-line bg-ink/85 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-fg uppercase backdrop-blur-sm">
              {event.category || 'Otros'}
            </span>
            <span
              className={cn(
                'rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase backdrop-blur-sm',
                statusTone[status],
              )}
            >
              {statusLabel(status)}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.02em] text-fg">
            {event.title}
          </h3>

          <div className="space-y-1.5 text-xs text-muted">
            <p className="flex items-center gap-2">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={15}
                strokeWidth={1.8}
                className="shrink-0 text-cyan-accent"
              />
              <span>{formatEventDay(event.date)}</span>
            </p>
            <p className="flex items-center gap-2">
              <HugeiconsIcon
                icon={Clock01Icon}
                size={15}
                strokeWidth={1.8}
                className="shrink-0 text-cyan-accent"
              />
              <span>{formatEventTime(event.date)} hs</span>
            </p>
            <p className="flex items-start gap-2">
              <HugeiconsIcon
                icon={Location01Icon}
                size={15}
                strokeWidth={1.8}
                className="mt-0.5 shrink-0 text-cyan-accent"
              />
              <span className="line-clamp-1">{event.location}</span>
            </p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
                Desde
              </p>
              <p className="mt-0.5 text-lg font-extrabold tracking-[-0.02em] text-fg">
                {formatPrice(event.price)}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p
                className={cn(
                  'text-[11px] font-semibold',
                  status === 'disponible' ? 'text-mint-accent' : 'text-muted',
                )}
              >
                {status === 'disponible'
                  ? `${event.availableTickets} disponibles`
                  : statusLabel(status)}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-fg transition-colors group-hover:text-aqua-accent">
                Ver detalle
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={14}
                  strokeWidth={1.8}
                />
              </span>
            </div>
          </div>
        </div>
      </button>
    </SpotlightCard>
  )
}

export default EventCard
