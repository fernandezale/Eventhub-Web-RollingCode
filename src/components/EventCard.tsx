import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Location01Icon } from '@hugeicons/core-free-icons'
import type { Event } from '../types/event'
import { formatEventDate, formatPrice, getEventStatus, statusLabel } from '../utils/eventFormatters'
import GlareHover from './reactbits/GlareHover'

export type EventCardProps = {
  event: Event
  onClick?: (event: Event) => void
}

const statusTone = {
  disponible: 'border-mint/35 bg-mint/12 text-mint',
  agotado: 'border-line bg-ink/70 text-muted',
  cancelado: 'border-danger/35 bg-danger/12 text-danger',
}

const EventCard = ({ event, onClick }: EventCardProps) => {
  const status = getEventStatus(event)
  const soldOut = status !== 'disponible'

  return (
    <GlareHover
      width="100%"
      height="100%"
      background="transparent"
      borderColor="transparent"
      borderRadius="1.25rem"
      glareColor="#f2b263"
      glareOpacity={0.22}
      glareSize={320}
      variant="streak"
      className="!block h-full w-full"
    >
      <button
        type="button"
        onClick={() => onClick?.(event)}
        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-line/90 bg-surface text-left transition-colors duration-300 hover:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-elevated">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm text-muted">Sin imagen</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-ink/75 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cream uppercase backdrop-blur-sm">
              {event.category || 'Otros'}
            </span>
          </div>
          <span
            className={`absolute top-3 right-3 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase backdrop-blur-sm ${statusTone[status]}`}
          >
            {statusLabel(status)}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          <div>
            <h3 className="line-clamp-2 font-display text-lg leading-tight font-bold tracking-tight text-cream">
              {event.title}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
              <HugeiconsIcon icon={Calendar03Icon} size={14} className="shrink-0 text-gold" />
              <span>{formatEventDate(event.date)}</span>
            </p>
            <p className="mt-1 flex items-start gap-1.5 text-xs text-muted">
              <HugeiconsIcon icon={Location01Icon} size={14} className="mt-0.5 shrink-0 text-gold" />
              <span className="line-clamp-1">{event.location}</span>
            </p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-line/70 pt-3.5">
            <div>
              <p className="text-[10px] tracking-widest text-muted uppercase">Desde</p>
              <p className="font-display text-lg font-bold text-cream">
                {formatPrice(event.price)}
              </p>
            </div>
            <span className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream transition-colors group-hover:border-gold group-hover:text-gold">
              {soldOut ? 'Ver detalle' : 'Comprar'}
            </span>
          </div>
        </div>
      </button>
    </GlareHover>
  )
}

export default EventCard
