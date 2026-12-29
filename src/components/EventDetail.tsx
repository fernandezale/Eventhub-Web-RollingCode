import { Link } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Calendar03Icon,
  Clock01Icon,
  Location01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import type { Event, EventStatus } from '../types/event'
import {
  formatEventDate,
  formatPrice,
  getEventStatus,
  statusLabel,
} from '../utils/eventFormatters'
import { Badge, Button, Modal } from './ui'

export type EventDetailProps = {
  event: Event
  onClose: () => void
  onBuy?: (event: Event) => void
}

const statusTone: Record<EventStatus, 'mint' | 'neutral' | 'danger'> = {
  disponible: 'mint',
  agotado: 'neutral',
  cancelado: 'danger',
}

const EventDetail = ({ event, onClose, onBuy }: EventDetailProps) => {
  const status = getEventStatus(event)
  const canBuy = status === 'disponible'
  const buyLabel = canBuy
    ? 'Comprar entrada'
    : status === 'cancelado'
      ? 'Evento cancelado'
      : 'Entradas agotadas'

  return (
    <Modal
      open
      onClose={onClose}
      title={event.title}
      className="w-[min(58rem,94vw)]"
    >
      <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-elevated">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          ) : (
            <div className="grid aspect-[4/3] place-items-center text-sm text-muted">
              Sin imagen
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-4 pt-14">
            <div className="flex flex-wrap gap-2">
              <Badge tone="gold">{event.category || 'Otros'}</Badge>
              <Badge tone={statusTone[status]}>{statusLabel(status)}</Badge>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <p className="text-sm leading-relaxed text-muted">
            {event.description || 'Sin descripción por ahora.'}
          </p>

          <dl className="mt-5 grid gap-3 rounded-2xl border border-line bg-ink/60 p-4 text-sm">
            <div className="flex items-start gap-3">
              <HugeiconsIcon icon={Calendar03Icon} size={17} strokeWidth={1.8} className="mt-0.5 shrink-0 text-aqua-accent" />
              <div>
                <dt className="text-[10px] tracking-widest text-muted uppercase">Fecha</dt>
                <dd className="text-fg">{formatEventDate(event.date)}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HugeiconsIcon icon={Location01Icon} size={17} strokeWidth={1.8} className="mt-0.5 shrink-0 text-aqua-accent" />
              <div>
                <dt className="text-[10px] tracking-widest text-muted uppercase">Lugar</dt>
                <dd className="text-fg">{event.location}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HugeiconsIcon icon={Ticket01Icon} size={17} strokeWidth={1.8} className="mt-0.5 shrink-0 text-aqua-accent" />
              <div>
                <dt className="text-[10px] tracking-widest text-muted uppercase">Disponibilidad</dt>
                <dd className="text-fg">
                  {event.availableTickets > 0
                    ? `${event.availableTickets} de ${event.capacity} entradas disponibles`
                    : 'Sin stock'}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-auto pt-6">
            <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
              <div>
                <p className="flex items-center gap-1.5 text-[10px] tracking-widest text-muted uppercase">
                  <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={1.8} />
                  Entrada general
                </p>
                <p className="font-display text-3xl font-bold text-fg">
                  {formatPrice(event.price)}
                </p>
              </div>
              <Badge tone={statusTone[status]}>{statusLabel(status)}</Badge>
            </div>
            <Button
              type="button"
              size="lg"
              disabled={!canBuy}
              onClick={() => onBuy?.(event)}
              className="mt-4 w-full"
            >
              {buyLabel}
            </Button>
            <Link
              to={`/eventos/${event._id}`}
              onClick={onClose}
              className="mt-3 inline-flex w-full items-center justify-center text-xs font-semibold text-muted transition-colors hover:text-aqua-accent"
            >
              Ver ficha completa
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default EventDetail
