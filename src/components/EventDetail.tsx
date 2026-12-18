import { useEffect, useRef } from "react"
import type { Event, EventStatus } from "../types/event"
import { formatEventDate, formatPrice, getEventStatus, statusLabel } from "../utils/eventFormatters"

export type EventDetailProps = {
  event: Event
  onClose: () => void
  onBuy?: (event: Event) => void
}

const statusStyles: Record<EventStatus, string> = {
  disponible: "border-mint-neon/30 bg-mint-neon/10 text-mint-neon",
  agotado: "border-border-subtle bg-bg-elevated text-text-muted",
  cancelado: "border-border-subtle bg-bg-elevated text-text-muted",
}

const EventDetail = ({ event, onClose, onBuy }: EventDetailProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const status = getEventStatus(event)
  const canBuy = status === "disponible"
  const buyLabel = canBuy
    ? "Comprar"
    : status === "cancelado"
      ? "Evento cancelado"
      : "Agotado"
  const availabilityLabel =
    event.availableTickets > 0 ? `${event.availableTickets} entradas disponibles` : "Sin stock"

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="event-detail-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      className="m-auto max-h-[92vh] w-[min(60rem,92vw)] overflow-y-auto rounded-2xl border border-border-subtle bg-bg-surface p-0 text-text-primary backdrop:bg-bg-base/70 backdrop:backdrop-blur-md"
    >
      <div className="relative grid gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-6">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-10 rounded-full bg-bg-elevated/80 p-2 text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="aspect-video w-full rounded-xl bg-bg-elevated object-cover md:aspect-4/3"
          />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-border-subtle bg-bg-elevated text-xs text-text-muted md:aspect-4/3">
            Sin imagen
          </div>
        )}

        <div className="min-w-0 space-y-3 md:pr-10">
          <div className="flex flex-wrap items-center gap-2">
            {event.category && (
              <span className="rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-1 text-xs font-medium text-text-muted">
                {event.category}
              </span>
            )}
            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
            >
              {statusLabel(status)}
            </span>
          </div>

          <h2 id="event-detail-title" className="text-xl font-bold leading-snug sm:text-2xl">
            {event.title}
          </h2>

          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-text-muted">Fecha</dt>
              <dd>{formatEventDate(event.date)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-text-muted">Ubicación</dt>
              <dd>{event.location}</dd>
            </div>
          </dl>

          {event.description && (
            <p className="text-sm leading-relaxed text-text-muted">{event.description}</p>
          )}

          <div className="flex flex-wrap items-end justify-between gap-2 border-t border-border-subtle pt-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-text-muted">Entrada</p>
              <p className="text-2xl font-bold text-mint-neon">{formatPrice(event.price)}</p>
            </div>
            <p className="text-xs text-text-muted">{availabilityLabel}</p>
          </div>

          <button
            type="button"
            onClick={() => onBuy?.(event)}
            disabled={!canBuy}
            className="w-full rounded-xl bg-violet-deep py-3 font-semibold text-text-primary transition-colors hover:bg-violet-mid disabled:cursor-not-allowed disabled:bg-bg-elevated disabled:text-text-muted disabled:hover:bg-bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
          >
            {buyLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default EventDetail
