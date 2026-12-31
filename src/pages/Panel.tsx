import { useEffect, useState, type FC } from 'react'
import { useSearchParams } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  AlertCircleIcon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Edit01Icon,
  Location01Icon,
  RefreshIcon,
  ShoppingBag01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import { useAuth } from '../context/auth'
import {
  cancelPurchase,
  getMyPurchases,
  type Purchase,
  type PurchaseStatus,
} from '../services/purchases.service'
import { formatEventDate, formatPrice } from '../utils/eventFormatters'
import PaymentApprovedModal from '../components/PaymentApprovedModal'
import ProfileModal from '../components/ProfileModal'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import TicketQr from '../components/TicketQr'
import { Badge, Button, IconButton, spotlightCardStyle } from '../components/ui'

type LoadStatus = 'loading' | 'ready' | 'error'

const CONFIRM_POLL_INTERVAL = 2000
const MAX_CONFIRM_ATTEMPTS = 10

const ROLE_LABELS: Record<string, string> = {
  cliente: 'Cliente',
  organizador: 'Organizador',
  superAdmin: 'SuperAdmin',
}

const PURCHASE_STATUS: Record<
  PurchaseStatus,
  { label: string; tone: 'gold' | 'mint' | 'danger'; spotlight: string }
> = {
  pending: { label: 'Pago pendiente', tone: 'gold', spotlight: '#56cfe1' },
  completed: { label: 'Confirmada', tone: 'mint', spotlight: '#80ffdb' },
  cancelled: { label: 'Cancelada', tone: 'danger', spotlight: '#6930c3' },
}

const purchaseDateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const PurchaseCard: FC<{
  purchase: Purchase
  cancelling: boolean
  onCancel: (purchaseId: string) => void
}> = ({ purchase, cancelling, onCancel }) => {
  const event = purchase.event
  const status = PURCHASE_STATUS[purchase.status] ?? {
    label: purchase.status,
    tone: 'gold' as const,
    spotlight: '#56cfe1',
  }
  const shortId = purchase._id.slice(-6).toUpperCase()

  return (
    <SpotlightCard
      theme="dark"
      spotlightColor={status.spotlight}
      intensity={0.11}
      borderGlow={0.55}
      spotlightSize={300}
      softness={0.8}
      className="h-full rounded-2xl! p-0!"
      style={spotlightCardStyle}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-elevated">
          {event?.image ? (
            <img
              src={event.image}
              alt={event.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-muted">
              <HugeiconsIcon icon={Ticket01Icon} size={32} strokeWidth={1.6} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
            <Badge tone={status.tone}>{status.label}</Badge>
            <span className="rounded-full border border-line bg-ink/85 px-2.5 py-1 text-[10px] font-bold tracking-wide text-fg uppercase backdrop-blur-sm">
              {purchase.quantity} {purchase.quantity === 1 ? 'entrada' : 'entradas'}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h2 className="line-clamp-2 text-xl leading-snug font-bold tracking-[-0.02em] text-fg">
            {event?.title ?? 'Evento no disponible'}
          </h2>

          <div className="mt-3 space-y-2 text-sm text-muted">
            {event ? (
              <>
                <p className="flex items-start gap-2">
                  <HugeiconsIcon
                    icon={Calendar03Icon}
                    size={16}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-cyan-accent"
                  />
                  <span>{formatEventDate(event.date)}</span>
                </p>
                <p className="flex items-start gap-2">
                  <HugeiconsIcon
                    icon={Location01Icon}
                    size={16}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-cyan-accent"
                  />
                  <span className="line-clamp-2">{event.location}</span>
                </p>
              </>
            ) : (
              <p>El evento de esta compra ya no está disponible.</p>
            )}
          </div>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
                Total
              </p>
              <p className="mt-0.5 text-2xl leading-tight font-extrabold tracking-[-0.03em] text-fg">
                {formatPrice(purchase.totalPrice)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                Compra del {purchaseDateFormatter.format(new Date(purchase.createdAt))}
              </p>
            </div>
            <p className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-fg/45">
              #{shortId}
            </p>
          </div>

          {purchase.status === 'completed' && event ? (
            <div className="mt-4 flex items-center gap-4 border-t border-line pt-4">
              <TicketQr
                eventId={event._id}
                size={112}
                className="rounded-xl p-2"
              />
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-cyan-accent uppercase">
                  Tu entrada
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Mostrá este QR en el acceso del evento.
                </p>
              </div>
            </div>
          ) : null}

          {purchase.status === 'pending' ? (
            <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">
                Podés cancelar mientras el pago siga pendiente.
              </p>
              <Button
                type="button"
                variant="danger"
                size="sm"
                disabled={cancelling}
                onClick={() => onCancel(purchase._id)}
                className="shrink-0"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={1.8} />
                {cancelling ? 'Cancelando…' : 'Cancelar compra'}
              </Button>
            </div>
          ) : null}
        </div>
      </article>
    </SpotlightCard>
  )
}

const PanelPage: FC = () => {
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedPurchaseId = searchParams.get('compra')?.trim() || null
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')
  const [confirmationError, setConfirmationError] = useState('')
  const [celebration, setCelebration] = useState<Purchase | null>(null)
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const confirming =
    Boolean(requestedPurchaseId) && !celebration && !confirmationError

  const reload = () => {
    setStatus('loading')
    setError('')
    setActionError('')
    setNotice('')
    setConfirmationError('')
    setReloadKey((value) => value + 1)
  }

  useEffect(() => {
    const controller = new AbortController()
    let timer: number | undefined
    let attempts = 0
    let cancelled = false
    let loaded = false

    const clearPurchaseParam = () => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete('compra')
          return next
        },
        { replace: true },
      )
    }

    const loadPurchases = async () => {
      attempts += 1

      try {
        const data = await getMyPurchases(controller.signal)
        if (cancelled) return

        const list = Array.isArray(data.purchases) ? data.purchases : []
        loaded = true
        setPurchases(list)
        setStatus('ready')
        setError('')

        if (!requestedPurchaseId) return

        setConfirmationError('')

        const target = list.find(
          (purchase) => purchase._id === requestedPurchaseId,
        )

        if (target?.status === 'completed') {
          setCelebration(target)
          clearPurchaseParam()
          return
        }

        if (target?.status === 'cancelled') {
          setConfirmationError(
            'La compra fue cancelada. No se confirmó ningún pago.',
          )
          clearPurchaseParam()
          return
        }

        if (attempts >= MAX_CONFIRM_ATTEMPTS) {
          setConfirmationError(
            'Todavía no recibimos la confirmación del pago. Si ya pagaste, actualizá en unos segundos.',
          )
          clearPurchaseParam()
          return
        }

        timer = window.setTimeout(() => {
          void loadPurchases()
        }, CONFIRM_POLL_INTERVAL)
      } catch (loadError) {
        if (
          cancelled ||
          (loadError instanceof DOMException && loadError.name === 'AbortError')
        ) {
          return
        }

        const message =
          loadError instanceof Error
            ? loadError.message
            : 'No pudimos obtener tus compras.'

        if (!requestedPurchaseId) {
          setError(message)
          setStatus('error')
          return
        }

        if (attempts >= MAX_CONFIRM_ATTEMPTS) {
          setConfirmationError(
            'No pudimos confirmar el pago. Intentá actualizar en unos segundos.',
          )
          if (!loaded) {
            setError(message)
            setStatus('error')
          }
          clearPurchaseParam()
          return
        }

        timer = window.setTimeout(() => {
          void loadPurchases()
        }, CONFIRM_POLL_INTERVAL)
      }
    }

    void loadPurchases()

    return () => {
      cancelled = true
      controller.abort()
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [reloadKey, requestedPurchaseId, setSearchParams])

  const handleCancelPurchase = async (purchaseId: string) => {
    if (
      !window.confirm(
        '¿Seguro que querés cancelar esta compra? Las entradas vuelven a quedar disponibles.',
      )
    ) {
      return
    }

    setActionError('')
    setNotice('')
    setCancellingId(purchaseId)
    try {
      await cancelPurchase(purchaseId)
      setPurchases((prev) =>
        prev.map((purchase) =>
          purchase._id === purchaseId
            ? { ...purchase, status: 'cancelled' }
            : purchase,
        ),
      )
      setNotice('Compra cancelada. Las entradas volvieron a estar disponibles.')
    } catch (cancelError) {
      setActionError(
        cancelError instanceof Error
          ? cancelError.message
          : 'No pudimos cancelar la compra.',
      )
    } finally {
      setCancellingId(null)
    }
  }

  const totalTickets = purchases
    .filter((purchase) => purchase.status !== 'cancelled')
    .reduce((total, purchase) => total + purchase.quantity, 0)
  const confirmedPurchases = purchases.filter(
    (purchase) => purchase.status === 'completed',
  ).length

  const summary = [
    { label: 'Compras registradas', value: purchases.length },
    { label: 'Entradas', value: totalTickets },
    { label: 'Confirmadas', value: confirmedPurchases },
  ]

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-line bg-surface/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(86,207,225,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-aqua-accent uppercase">
                Mi panel
              </p>
              <h1 className="mt-2 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-fg sm:text-5xl">
                Tus compras, en un solo lugar.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Revisá el detalle de tus compras y el estado de cada pedido.
                {user?.username ? ` Hola, ${user.username}.` : ''}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-line bg-ink/70 p-4 backdrop-blur-sm">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cyan-accent/10 font-display text-base font-bold text-cyan-accent">
                {(user?.username || user?.email || 'T').slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-fg">
                  {user?.username || 'Tu cuenta'}
                </p>
                <p className="truncate text-xs text-muted">{user?.email}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.14em] text-aqua-accent uppercase">
                  {ROLE_LABELS[user?.role ?? ''] ?? user?.role}
                </p>
              </div>
              <IconButton
                label="Editar perfil"
                onClick={() => setProfileOpen(true)}
                className="shrink-0"
              >
                <HugeiconsIcon icon={Edit01Icon} size={16} strokeWidth={1.8} />
              </IconButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {confirming ? (
          <SpotlightCard
            theme="dark"
            spotlightColor="#56cfe1"
            intensity={0.1}
            borderGlow={0.5}
            spotlightSize={320}
            softness={0.8}
            className="mb-6 rounded-2xl! p-0!"
            style={spotlightCardStyle}
          >
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-4 p-5"
            >
              <span
                aria-hidden="true"
                className="size-10 shrink-0 animate-spin rounded-full border-2 border-cyan-accent/20 border-t-cyan-accent"
              />
              <div>
                <p className="font-semibold text-fg">Confirmando pago…</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Estamos esperando la confirmación de Mercado Pago. Puede
                  tardar unos segundos.
                </p>
              </div>
            </div>
          </SpotlightCard>
        ) : null}

        {confirmationError ? (
          <div
            role="alert"
            className="mb-6 flex flex-col gap-3 rounded-2xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger sm:flex-row sm:items-center sm:justify-between"
          >
            <p>{confirmationError}</p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={reload}
              className="shrink-0"
            >
              <HugeiconsIcon icon={RefreshIcon} size={15} strokeWidth={1.8} />
              Actualizar
            </Button>
          </div>
        ) : null}

        {status === 'loading' ? (
          <div role="status" aria-live="polite">
            <span className="sr-only">Cargando tus compras…</span>
            <div className="grid gap-5 lg:grid-cols-2" aria-hidden="true">
              {[0, 1].map((item) => (
                <div
                  key={item}
                  className="h-[24rem] animate-pulse rounded-2xl border border-line bg-surface"
                />
              ))}
            </div>
          </div>
        ) : null}

        {status === 'error' ? (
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
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <span className="grid size-12 place-items-center rounded-2xl border border-danger/35 bg-danger/10 text-danger">
                <HugeiconsIcon icon={AlertCircleIcon} size={22} strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 text-xl font-bold tracking-[-0.02em] text-fg">
                No pudimos cargar tus compras.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {error || 'Revisá tu conexión e intentá de nuevo.'}
              </p>
              <Button
                type="button"
                size="md"
                className="mt-6"
                onClick={reload}
              >
                <HugeiconsIcon icon={RefreshIcon} size={16} strokeWidth={1.8} />
                Volver a intentar
              </Button>
            </div>
          </SpotlightCard>
        ) : null}

        {status === 'ready' && purchases.length === 0 ? (
          <SpotlightCard
            theme="dark"
            spotlightColor="#5e60ce"
            intensity={0.1}
            borderGlow={0.5}
            spotlightSize={360}
            softness={0.8}
            className="rounded-2xl! p-0!"
            style={spotlightCardStyle}
          >
            <div className="flex flex-col items-center px-6 py-16 text-center sm:py-20">
              <span className="grid size-14 place-items-center rounded-2xl border border-line bg-ink text-cyan-accent">
                <HugeiconsIcon icon={ShoppingBag01Icon} size={26} strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-fg">
                Todavía no tenés compras.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                Cuando compres tu primera entrada, la vas a ver acá con su
                detalle y estado.
              </p>
              <a
                href="/#eventos"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-violet-deep px-5 text-sm font-semibold text-fg transition-colors hover:bg-violet-mid"
              >
                Explorar eventos
              </a>
            </div>
          </SpotlightCard>
        ) : null}

        {status === 'ready' && purchases.length > 0 ? (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              {summary.map((item) => (
                <SpotlightCard
                  key={item.label}
                  theme="dark"
                  spotlightColor="#56cfe1"
                  intensity={0.1}
                  borderGlow={0.5}
                  spotlightSize={260}
                  softness={0.8}
                  className="rounded-2xl! p-0!"
                  style={spotlightCardStyle}
                >
                  <div className="p-5">
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                      {item.label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-fg">
                      {item.value}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl">
                  Mis compras
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  El estado se actualiza según el avance de cada pedido.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={reload}
              >
                <HugeiconsIcon icon={RefreshIcon} size={15} strokeWidth={1.8} />
                Actualizar
              </Button>
            </div>

            {actionError ? (
              <p
                role="alert"
                className="mt-4 rounded-2xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger"
              >
                {actionError}
              </p>
            ) : null}

            {notice ? (
              <p
                role="status"
                className="mt-4 flex items-center gap-2 rounded-2xl border border-mint-accent/35 bg-mint-accent/10 px-4 py-3 text-sm text-mint-accent"
              >
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={17}
                  strokeWidth={1.8}
                />
                {notice}
              </p>
            ) : null}

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {purchases.map((purchase) => (
                <PurchaseCard
                  key={purchase._id}
                  purchase={purchase}
                  cancelling={cancellingId === purchase._id}
                  onCancel={(purchaseId) => {
                    void handleCancelPurchase(purchaseId)
                  }}
                />
              ))}
            </div>
          </>
        ) : null}
      </section>

      {profileOpen ? <ProfileModal onClose={() => setProfileOpen(false)} /> : null}
      {celebration ? (
        <PaymentApprovedModal
          purchase={celebration}
          onClose={() => setCelebration(null)}
        />
      ) : null}
    </div>
  )
}

export default PanelPage
