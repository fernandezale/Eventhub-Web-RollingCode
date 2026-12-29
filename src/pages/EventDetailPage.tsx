import { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft01Icon,
  Calendar03Icon,
  Location01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import type { Event, EventStatus } from '../types/event'
import type { LayoutOutletContext } from '../types/navigation'
import { useAuth } from '../context/auth'
import { getEventById } from '../services/events.service'
import {
  formatEventDate,
  formatPrice,
  getEventStatus,
  statusLabel,
} from '../utils/eventFormatters'
import PurchaseModal from '../components/PurchaseModal'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import { Badge, Button, SectionHeading, spotlightCardStyle } from '../components/ui'

type DetailStatus = 'loading' | 'ready' | 'error'

const statusTone: Record<EventStatus, 'mint' | 'neutral' | 'danger'> = {
  disponible: 'mint',
  agotado: 'neutral',
  cancelado: 'danger',
}

const EventDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const { openLogin } = useOutletContext<LayoutOutletContext>()
  const [event, setEvent] = useState<Event | null>(null)
  const [status, setStatus] = useState<DetailStatus>(id ? 'loading' : 'error')
  const [error, setError] = useState(
    id ? '' : 'El evento solicitado no existe.',
  )
  const [purchaseOpen, setPurchaseOpen] = useState(false)

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()

    const loadEvent = async () => {
      try {
        const data = await getEventById(id, controller.signal)
        setEvent(data.event)
        setStatus('ready')
      } catch (loadError) {
        if (loadError instanceof DOMException && loadError.name === 'AbortError') return
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'No pudimos cargar el evento.',
        )
        setStatus('error')
      }
    }

    void loadEvent()
    return () => controller.abort()
  }, [id])

  const handleBuy = () => {
    if (!event) return

    if (!user) {
      openLogin(`/eventos/${event._id}`)
      return
    }

    setPurchaseOpen(true)
  }

  const handlePurchased = (eventId: string, quantity: number) => {
    setEvent((current) =>
      current && current._id === eventId
        ? {
            ...current,
            availableTickets: Math.max(0, current.availableTickets - quantity),
          }
        : current,
    )
  }

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-[28rem] animate-pulse rounded-3xl border border-line bg-surface" />
      </div>
    )
  }

  if (status === 'error' || !event) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <SpotlightCard
          theme="dark"
          spotlightColor="#56cfe1"
          intensity={0.1}
          borderGlow={0.5}
          spotlightSize={340}
          softness={0.8}
          className="rounded-2xl! p-0!"
          style={spotlightCardStyle}
        >
          <div className="px-6 py-14 text-center">
            <HugeiconsIcon
              icon={Ticket01Icon}
              size={34}
              strokeWidth={1.6}
              className="mx-auto text-muted/60"
            />
            <h1 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em]">
              No pudimos mostrar este evento
            </h1>
            <p role="alert" className="mt-2 text-sm text-muted">
              {error || 'El evento no está disponible.'}
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-violet-deep px-5 text-sm font-semibold text-fg transition-colors hover:bg-violet-mid"
            >
              Volver al inicio
            </Link>
          </div>
        </SpotlightCard>
      </div>
    )
  }

  const eventStatus = getEventStatus(event)
  const canBuy = eventStatus === 'disponible'
  const buyLabel = canBuy
    ? 'Comprar entrada'
    : eventStatus === 'cancelado'
      ? 'Evento cancelado'
      : 'Entradas agotadas'

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-line bg-surface/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(86,207,225,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            to="/"
            className="mb-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-aqua-accent"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.8} />
            Volver a los eventos
          </Link>

          <SectionHeading
            eyebrow={event.category || 'Otros'}
            title={event.title}
            description={event.description || 'Sin descripción por ahora.'}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <SpotlightCard
            theme="dark"
            spotlightColor="#56cfe1"
            intensity={0.1}
            borderGlow={0.55}
            spotlightSize={360}
            softness={0.8}
            className="rounded-3xl! p-0!"
            style={spotlightCardStyle}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-elevated">
              {event.image ? (
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full place-items-center text-sm text-muted">
                  Sin imagen
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
                <Badge tone="gold">{event.category || 'Otros'}</Badge>
                <Badge tone={statusTone[eventStatus]}>{statusLabel(eventStatus)}</Badge>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="dark"
            spotlightColor="#56cfe1"
            intensity={0.1}
            borderGlow={0.55}
            spotlightSize={320}
            softness={0.8}
            className="rounded-3xl! p-0!"
            style={spotlightCardStyle}
          >
            <div className="flex h-full flex-col p-6 sm:p-7">
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <HugeiconsIcon
                    icon={Calendar03Icon}
                    size={18}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-aqua-accent"
                  />
                  <div>
                    <dt className="text-[10px] tracking-widest text-muted uppercase">Fecha</dt>
                    <dd className="text-fg">{formatEventDate(event.date)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HugeiconsIcon
                    icon={Location01Icon}
                    size={18}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-aqua-accent"
                  />
                  <div>
                    <dt className="text-[10px] tracking-widest text-muted uppercase">Lugar</dt>
                    <dd className="text-fg">{event.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HugeiconsIcon
                    icon={Ticket01Icon}
                    size={18}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-aqua-accent"
                  />
                  <div>
                    <dt className="text-[10px] tracking-widest text-muted uppercase">
                      Disponibilidad
                    </dt>
                    <dd className="text-fg">
                      {event.availableTickets > 0
                        ? `${event.availableTickets} de ${event.capacity} entradas disponibles`
                        : 'Sin stock'}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-auto pt-8">
                <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
                  <div>
                    <p className="text-[10px] tracking-widest text-muted uppercase">
                      Entrada general
                    </p>
                    <p className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg">
                      {formatPrice(event.price)}
                    </p>
                  </div>
                  <Badge tone={statusTone[eventStatus]}>{statusLabel(eventStatus)}</Badge>
                </div>
                <Button
                  type="button"
                  size="lg"
                  disabled={!canBuy}
                  onClick={handleBuy}
                  className="mt-5 w-full"
                >
                  <HugeiconsIcon icon={Ticket01Icon} size={17} strokeWidth={1.8} />
                  {buyLabel}
                </Button>
                {!user && canBuy ? (
                  <p className="mt-3 text-center text-xs text-muted">
                    Ingresá a tu cuenta para completar la compra.
                  </p>
                ) : null}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {purchaseOpen ? (
        <PurchaseModal
          event={event}
          onClose={() => setPurchaseOpen(false)}
          onPurchased={handlePurchased}
        />
      ) : null}
    </div>
  )
}

export default EventDetailPage
