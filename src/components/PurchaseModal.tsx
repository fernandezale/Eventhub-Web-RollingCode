import { useState } from 'react'
import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Add01Icon,
  CheckmarkCircle02Icon,
  MinusSignIcon,
  ShoppingBag01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import type { Event } from '../types/event'
import { createPurchase } from '../services/purchases.service'
import { formatEventDate, formatPrice } from '../utils/eventFormatters'
import SpotlightCard from './reactbits/SpotlightCard'
import { Badge, Button, IconButton, Modal, spotlightCardStyle } from './ui'

type PurchaseModalProps = {
  event: Event
  onClose: () => void
  onPurchased: (eventId: string, quantity: number) => void
}

const PurchaseModal = ({ event, onClose, onPurchased }: PurchaseModalProps) => {
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'redirecting' | 'success'
  >('idle')
  const [error, setError] = useState('')

  const maxQuantity = Math.max(1, event.availableTickets)
  const total = event.price * quantity
  const submitting = status === 'submitting' || status === 'redirecting'

  const changeQuantity = (delta: number) => {
    setQuantity((current) =>
      Math.min(maxQuantity, Math.max(1, current + delta)),
    )
  }

  const handleSubmit = async () => {
    if (event.availableTickets <= 0) {
      setError('Ya no quedan entradas disponibles para este evento.')
      return
    }

    setError('')
    setStatus('submitting')
    try {
      const result = await createPurchase({ eventId: event._id, quantity })

      if (result.checkoutUrl) {
        onPurchased(event._id, quantity)
        setStatus('redirecting')
        window.location.assign(result.checkoutUrl)
        return
      }

      if (result.purchase?.status !== 'completed') {
        throw new Error('No pudimos iniciar el pago. Intentá nuevamente.')
      }

      onPurchased(event._id, quantity)
      setStatus('success')
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'No pudimos completar la compra.',
      )
      setStatus('idle')
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={status === 'success' ? 'Compra confirmada' : 'Comprar entradas'}
      description={
        status === 'success'
          ? 'Tus entradas ya están disponibles en el panel.'
          : event.title
      }
      className="w-[min(34rem,94vw)]"
    >
      {status === 'success' ? (
        <div className="text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full border border-mint-accent/35 bg-mint-accent/10 text-mint-accent">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={30} strokeWidth={1.8} />
          </span>
          <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-fg">
            {quantity} {quantity === 1 ? 'entrada confirmada' : 'entradas confirmadas'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            La compra quedó confirmada y podés revisar el detalle desde tu panel.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button type="button" onClick={() => navigate('/panel')}>
              <HugeiconsIcon icon={ShoppingBag01Icon} size={16} strokeWidth={1.8} />
              Ir a mis compras
            </Button>
            <Button type="button" variant="secondary" onClick={onClose}>
              Seguir mirando
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <SpotlightCard
            theme="dark"
            spotlightColor="#56cfe1"
            intensity={0.1}
            borderGlow={0.5}
            spotlightSize={280}
            softness={0.8}
            className="rounded-2xl! p-0!"
            style={spotlightCardStyle}
          >
            <div className="flex gap-4 p-4">
              <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-line bg-elevated">
                {event.image ? (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-muted">
                    <HugeiconsIcon icon={Ticket01Icon} size={24} strokeWidth={1.6} />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <Badge tone="gold">{event.category || 'Otros'}</Badge>
                <h3 className="mt-2 line-clamp-2 font-semibold leading-snug text-fg">
                  {event.title}
                </h3>
                <p className="mt-1.5 text-xs text-muted">{formatEventDate(event.date)}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted">{event.location}</p>
              </div>
            </div>
          </SpotlightCard>

          <div className="rounded-2xl border border-line bg-ink/60 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
                  Cantidad
                </p>
                <p className="mt-1 text-xs text-muted">
                  {event.availableTickets} disponibles
                </p>
              </div>
              <div className="flex items-center gap-2">
                <IconButton
                  label="Quitar una entrada"
                  onClick={() => changeQuantity(-1)}
                  disabled={submitting || quantity <= 1}
                  className="disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={1.8} />
                </IconButton>
                <span
                  aria-live="polite"
                  className="w-9 text-center font-display text-xl font-bold text-fg"
                >
                  {quantity}
                </span>
                <IconButton
                  label="Agregar una entrada"
                  onClick={() => changeQuantity(1)}
                  disabled={submitting || quantity >= maxQuantity}
                  className="disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.8} />
                </IconButton>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 border-t border-line pt-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
                  Total
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg">
                  {formatPrice(total)}
                </p>
              </div>
              <Badge tone="gold">
                {event.price === 0 ? 'Gratis' : 'Pago online'}
              </Badge>
            </div>
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger"
            >
              {error}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={onClose} disabled={submitting}>
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={submitting || event.availableTickets <= 0}
            >
              <HugeiconsIcon icon={Ticket01Icon} size={16} strokeWidth={1.8} />
              {status === 'redirecting'
                ? 'Redirigiendo…'
                : submitting
                  ? 'Procesando…'
                  : 'Confirmar compra'}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default PurchaseModal
