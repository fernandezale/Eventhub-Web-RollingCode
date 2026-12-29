import { useEffect, useState, type FC } from 'react'
import { useOutletContext } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowDataTransferHorizontalIcon,
  ArrowRight01Icon,
  BellIcon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Compass01Icon,
  EyeIcon,
  Location01Icon,
  Mail01Icon,
  QrCodeIcon,
  SmartPhone01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import { EventsCarousel } from '../components/EventCarrusel'
import SponsorsCarousel from '../components/SponsorsCarousel'
import { SPONSORS } from '../data/sponsors'
import type { Event } from '../types/event'
import type { LayoutOutletContext } from '../types/navigation'
import EventDetail from '../components/EventDetail'
import EventsGrid from '../components/EventsGrid'
import PurchaseModal from '../components/PurchaseModal'
import {
  formatEventDay,
  formatEventTime,
  formatPrice,
  getEventStatus,
  statusLabel,
} from '../utils/eventFormatters'
import { Button, SectionHeading, cn, spotlightCardStyle } from '../components/ui'
import HeroLightTunnelBackground from '../components/HeroLightTunnelBackground'
import FaqAccordion, { type FaqItem } from '../components/FaqAccordion'
import BlurText from '../components/reactbits/BlurText'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import TearTicket from '../components/reactbits/TearTicket'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useAuth } from '../context/auth'
import { getEvents } from '../services/events.service'

type EventsStatus = 'loading' | 'ready' | 'error'

const STEPS = [
  {
    icon: Compass01Icon,
    title: 'Explorá la cartelera',
    description:
      'Mirá los eventos publicados y filtrá por categoría sin crear una cuenta.',
    available: true,
    points: [
      'Cartelera pública con eventos activos',
      'Filtros por música, gastronomía, teatro y más',
      'Ficha con foto, fecha, hora y lugar',
    ],
  },
  {
    icon: EyeIcon,
    title: 'Revisá cada fecha',
    description:
      'Abrí el detalle del evento y compará precio y disponibilidad antes de salir.',
    available: true,
    points: [
      'Precio desde y entradas disponibles',
      'Ubicación completa del venue',
      'Detalle del evento en un solo lugar',
    ],
  },
  {
    icon: Ticket01Icon,
    title: 'Reservá tus entradas',
    description:
      'Elegí la cantidad que querés y reservalas. El pago online y la entrada digital están en camino.',
    available: true,
    points: [
      'Reserva inmediata con pago pendiente',
      'Seguimiento y cancelación desde tu panel',
      'Próximamente: pago online y QR en el celular',
    ],
  },
]

const DIGITAL_FEATURES = [
  {
    icon: QrCodeIcon,
    title: 'QR en el celular',
    description:
      'La entrada se abre desde el teléfono y se escanea en el acceso, sin pasar por taquilla.',
    points: ['Acceso directo desde el celular', 'Sin impresión ni retiro físico'],
  },
  {
    icon: Mail01Icon,
    title: 'Confirmación por mail',
    description:
      'Al aprobarse la compra recibís el comprobante y la entrada en tu correo.',
    points: ['Comprobante de compra', 'Copia de la entrada adjunta'],
  },
  {
    icon: ArrowDataTransferHorizontalIcon,
    title: 'Transferencia de entradas',
    description:
      'Pasá una entrada a otra persona desde tu cuenta sin compartir capturas.',
    points: ['Envío a otra cuenta de Ticketo', 'Registro de la transferencia'],
  },
  {
    icon: BellIcon,
    title: 'Recordatorios',
    description:
      'Avisos antes del evento con horario, ubicación y datos de acceso.',
    points: ['Aviso previo a la fecha', 'Cambios o cancelaciones del evento'],
  },
]

const APP_POINTS = [
  'Tus entradas en un solo lugar',
  'Acceso rápido con QR',
  'Avisos antes de cada evento',
]

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cómo puedo pagar mi entrada?',
    answer:
      'Podés pagar con Mercado Pago (dinero en cuenta, débito o crédito), con tarjeta internacional a través de Stripe o por transferencia bancaria. Con Mercado Pago y Stripe la confirmación es inmediata; las transferencias se acreditan dentro de las 24 horas hábiles y hasta entonces la reserva queda pendiente. Hay hasta 3 cuotas sin interés con tarjetas seleccionadas y los recargos en cuotas dependen de la promoción vigente del banco.',
  },
  {
    question: '¿Cómo recibo mi entrada?',
    answer:
      'Cuando se confirma el pago te enviamos la entrada digital por mail con su código QR y también queda disponible en tu panel de Ticketo. Si no la encontrás, revisá las carpetas de spam o promociones y escribinos. No hace falta imprimirla: podés mostrarla directamente desde el celular.',
  },
  {
    question: '¿Puedo devolver o cambiar una entrada?',
    answer:
      'Sí. Podés pedir la devolución hasta 72 horas antes del evento y te reintegramos el 100% del valor de la entrada menos la comisión del servicio, en el mismo medio de pago, dentro de los 10 días hábiles. Los cambios de función se pueden hacer hasta 48 horas antes, sujetos a disponibilidad. Si el evento se cancela o se reprograma, la devolución es total y sin cargos.',
  },
  {
    question: '¿Cómo se accede al evento?',
    answer:
      'Presentá el QR de tu entrada desde el celular junto con tu DNI o documento equivalente en la puerta. Las puertas abren una hora antes del horario indicado y recomendamos llegar con 30 minutos de anticipación. Salvo que el evento indique lo contrario, los menores de 18 años deben ingresar acompañados por un adulto responsable.',
  },
  {
    question: '¿Cómo envío un reclamo?',
    answer:
      'Escribinos a reclamos@ticketo.com.ar con tu nombre, el número de compra y el evento. Respondemos todos los mensajes dentro de las 48 horas hábiles. También podés gestionar cancelaciones y cambios desde tu panel o por el mismo correo.',
  },
]

const HomePage: FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [purchaseEvent, setPurchaseEvent] = useState<Event | null>(null)
  const [events, setEvents] = useState<Event[]>([])
  const [eventsStatus, setEventsStatus] = useState<EventsStatus>('loading')
  const [eventsError, setEventsError] = useState('')
  const compactTicket = useMediaQuery('(max-width: 639px)')
  const extraCompactTicket = useMediaQuery('(max-width: 399px)')
  const { user } = useAuth()
  const { openLogin } = useOutletContext<LayoutOutletContext>()

  useEffect(() => {
    const controller = new AbortController()

    const loadEvents = async () => {
      try {
        const data = await getEvents(
          { limit: 50, sort: 'date', order: 'asc' },
          controller.signal,
        )
        setEvents(data.events ?? [])
        setEventsStatus('ready')
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setEventsError(
          error instanceof Error ? error.message : 'No pudimos cargar los eventos.',
        )
        setEventsStatus('error')
      }
    }

    void loadEvents()
    return () => controller.abort()
  }, [])

  const mainEvent = events[0] ?? null
  const featuredEvents = events.slice(0, 6)
  const mainStatus = mainEvent ? getEventStatus(mainEvent) : 'agotado'
  const mainAvailable = mainStatus === 'disponible'

  const handleSelectEvent = (event: Event) => setSelectedEvent(event)

  const handleBuy = (event: Event) => {
    setSelectedEvent(null)
    if (!user) {
      openLogin(`/eventos/${event._id}`)
      return
    }
    setPurchaseEvent(event)
  }

  const handlePurchased = (eventId: string, quantity: number) => {
    const updateEvent = (event: Event) =>
      event._id === eventId
        ? {
            ...event,
            availableTickets: Math.max(0, event.availableTickets - quantity),
          }
        : event

    setEvents((prev) => prev.map(updateEvent))
    setSelectedEvent((prev) => (prev ? updateEvent(prev) : prev))
    setPurchaseEvent((prev) => (prev ? updateEvent(prev) : prev))
  }

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-line">
        <HeroLightTunnelBackground />

        <div className="relative z-10 mx-auto flex max-w-7xl items-center px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[calc(100svh-4.25rem)] lg:px-8 lg:py-24">
          <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h1 className="max-w-4xl text-[clamp(2.75rem,7.4vw,6.25rem)] leading-[0.94] font-extrabold tracking-[-0.045em] text-balance text-fg">
                <BlurText
                  text="Entradas para lo que pasa."
                  animateBy="words"
                  direction="bottom"
                  delay={90}
                  trigger="load"
                  blur={8}
                  className="justify-start text-[clamp(2.75rem,7.4vw,6.25rem)] leading-[0.94] font-extrabold tracking-[-0.045em] text-fg"
                />
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-fg/70 sm:mt-7 sm:text-lg">
                Recitales, festivales, teatro y ferias en un solo lugar. Encontrá
                tu próxima salida y mirá el detalle de cada fecha.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
                <a
                  href="#eventos"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-violet-deep px-6 text-sm font-semibold text-fg shadow-glow transition-colors hover:bg-violet-mid"
                >
                  Explorar eventos
                  <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.8} />
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex h-12 items-center rounded-full border border-line bg-surface/70 px-6 text-sm font-semibold text-fg backdrop-blur-sm transition-colors hover:border-aqua-accent/60 hover:text-aqua-accent"
                >
                  Cómo funciona
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="relative w-full max-w-[460px]">
                {mainEvent ? (
                  <>
                    <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(94,96,206,0.28),rgba(78,168,222,0.12)_45%,transparent_72%)] blur-2xl" />
                    <TearTicket
                      width={extraCompactTicket ? 330 : compactTicket ? 360 : 460}
                      height={extraCompactTicket ? 304 : compactTicket ? 320 : 340}
                      stubSize={extraCompactTicket ? 82 : compactTicket ? 86 : 112}
                      radius={24}
                      rotate={3}
                      border
                      borderColor="rgba(255,255,255,0.18)"
                      background="#111111"
                      color="#f5f5f5"
                      stubBackground="linear-gradient(160deg, #7400b8 0%, #5e60ce 52%, #4ea8de 100%)"
                      image={mainEvent.image}
                      imageAlt={mainEvent.title}
                      scrim
                      ariaLabel="Desprender el talón de la entrada destacada"
                      stub={
                        <div className="flex h-full flex-col items-center justify-center gap-1.5 px-2 text-center text-fg">
                          <HugeiconsIcon icon={Ticket01Icon} size={22} strokeWidth={1.8} />
                          <span className="text-[9px] font-bold tracking-[0.22em] uppercase">
                            Admit one
                          </span>
                          <span className="text-base font-extrabold tracking-tight">
                            Ticketo
                          </span>
                          <span className="font-mono text-[9px] tracking-[0.16em] text-fg/80">
                            #EV-001
                          </span>
                        </div>
                      }
                    >
                      <div className="flex h-full flex-col justify-end p-5">
                        <p className="text-[10px] font-bold tracking-[0.16em] text-aqua-accent uppercase">
                          Evento destacado · {mainEvent.category || 'Otros'}
                        </p>
                        <h2 className="mt-1.5 line-clamp-2 text-[1.35rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-fg">
                          {mainEvent.title}
                        </h2>
    
                        <div className="mt-2.5 space-y-1 text-xs text-fg/80">
                          <p className="flex items-center gap-1.5">
                            <HugeiconsIcon
                              icon={Calendar03Icon}
                              size={14}
                              strokeWidth={1.8}
                              className="shrink-0 text-cyan-accent"
                            />
                            <span>{formatEventDay(mainEvent.date)}</span>
                            <span aria-hidden="true" className="text-fg/35">·</span>
                            <HugeiconsIcon
                              icon={Clock01Icon}
                              size={14}
                              strokeWidth={1.8}
                              className="shrink-0 text-cyan-accent"
                            />
                            <span>{formatEventTime(mainEvent.date)} hs</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <HugeiconsIcon
                              icon={Location01Icon}
                              size={14}
                              strokeWidth={1.8}
                              className="shrink-0 text-cyan-accent"
                            />
                            <span className="line-clamp-1">{mainEvent.location}</span>
                          </p>
                        </div>
    
                        <div className="mt-4 flex items-end justify-between gap-3 border-t border-fg/10 pt-3.5">
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold tracking-[0.14em] text-fg/60 uppercase">
                              Desde
                            </p>
                            <p className="text-2xl leading-tight font-extrabold tracking-[-0.03em] text-fg">
                              {formatPrice(mainEvent.price)}
                            </p>
                            <p
                              className={
                                mainAvailable
                                  ? 'text-[11px] font-semibold text-mint-accent'
                                  : 'text-[11px] font-semibold text-fg/60'
                              }
                            >
                              {mainAvailable
                                ? `${mainEvent.availableTickets} disponibles`
                                : statusLabel(mainStatus)}
                            </p>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              if (mainAvailable) handleBuy(mainEvent)
                              else handleSelectEvent(mainEvent)
                            }}
                            className="shrink-0"
                          >
                            {mainAvailable ? 'Comprar' : 'Ver detalle'}
                            <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={1.8} />
                          </Button>
                        </div>
                      </div>
                    </TearTicket>
                    <p className="mt-5 text-center text-xs text-fg/55">
                      Arrastrá el talón para desprender la entrada.
                    </p>
                  </>
                ) : (
                  <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-line bg-surface/70 px-6 text-center text-sm text-muted">
                    {eventsStatus === 'loading'
                      ? 'Cargando eventos…'
                      : eventsError || 'Todavía no hay eventos publicados.'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {eventsStatus === 'ready' && featuredEvents.length > 0 ? (
        <EventsCarousel events={featuredEvents} onSelectEvent={handleSelectEvent} />
      ) : null}

      {selectedEvent ? (
        <EventDetail
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onBuy={handleBuy}
        />
      ) : null}

      {purchaseEvent ? (
        <PurchaseModal
          event={purchaseEvent}
          onClose={() => setPurchaseEvent(null)}
          onPurchased={handlePurchased}
        />
      ) : null}

      <EventsGrid
        events={events}
        loading={eventsStatus === 'loading'}
        error={eventsStatus === 'error' ? eventsError : ''}
        onSelectEvent={handleSelectEvent}
      />

      {/* Cómo funciona */}
      <section
        id="como-funciona"
        className="relative border-y border-line bg-surface/40 py-16 sm:py-20"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(94,96,206,0.12),transparent_58%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Cómo funciona"
            description="Lo que ya podés hacer hoy en Ticketo y lo que viene en camino, paso a paso."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((item) => {
              const Icon = item.icon
              return (
                <SpotlightCard
                  key={item.title}
                  theme="dark"
                  spotlightColor={item.available ? '#4ea8de' : '#6930c3'}
                  intensity={0.11}
                  borderGlow={0.55}
                  spotlightSize={300}
                  softness={0.8}
                  className="h-full rounded-2xl! p-0!"
                  style={spotlightCardStyle}
                >
                  <article className="flex h-full flex-col p-5 sm:p-6">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-ink text-cyan-accent">
                      <HugeiconsIcon icon={Icon} size={20} strokeWidth={1.8} />
                    </span>

                    <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-fg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-fg/75"
                        >
                          <HugeiconsIcon
                            icon={item.available ? CheckmarkCircle02Icon : Clock01Icon}
                            size={16}
                            strokeWidth={1.8}
                            className={cn(
                              'mt-0.5 shrink-0',
                              item.available ? 'text-mint-accent' : 'text-aqua-accent',
                            )}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase',
                          item.available
                            ? 'border-mint-accent/30 bg-mint-accent/10 text-mint-accent'
                            : 'border-aqua-accent/30 bg-aqua-accent/10 text-aqua-accent',
                        )}
                      >
                        <HugeiconsIcon
                          icon={item.available ? CheckmarkCircle02Icon : Clock01Icon}
                          size={14}
                          strokeWidth={1.8}
                        />
                        {item.available ? 'Disponible' : 'Próximamente'}
                      </span>
                    </div>
                  </article>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Entrada digital */}
      <section id="entrada-digital" className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Tu entrada digital"
            description="El pago online y la entrada digital son las próximas funciones del flujo de compra. Estas son las novedades que se van a habilitar cuando estén listas."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {DIGITAL_FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <SpotlightCard
                    key={feature.title}
                    theme="dark"
                    spotlightColor="#5e60ce"
                    intensity={0.11}
                    borderGlow={0.55}
                    spotlightSize={280}
                    softness={0.8}
                    className="h-full rounded-2xl! p-0!"
                    style={spotlightCardStyle}
                  >
                    <article className="flex h-full flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-ink text-cyan-accent">
                          <HugeiconsIcon icon={Icon} size={20} strokeWidth={1.8} />
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
                          <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={1.8} />
                          Próximamente
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-fg">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {feature.description}
                      </p>

                      <ul className="mt-auto space-y-2 border-t border-line pt-4">
                        {feature.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-snug text-fg/70"
                          >
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-aqua-accent/80" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </SpotlightCard>
                )
              })}
            </div>

            <SpotlightCard
              theme="dark"
              spotlightColor="#80ffdb"
              intensity={0.12}
              borderGlow={0.6}
              spotlightSize={340}
              softness={0.8}
              className="rounded-2xl! p-0! lg:col-span-4"
              style={spotlightCardStyle}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_right,rgba(86,207,225,0.12),transparent_55%)] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-ink text-cyan-accent">
                    <HugeiconsIcon icon={SmartPhone01Icon} size={20} strokeWidth={1.8} />
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.16em] text-aqua-accent uppercase">
                    App Ticketo
                  </span>
                </div>

                <h3 className="mt-5 text-2xl leading-tight font-bold tracking-[-0.03em] text-fg">
                  Tus entradas, siempre a mano.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Estamos trabajando en la app para reunir tus entradas,
                  transferencias y recordatorios en el celular.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {APP_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-fg/75"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={16}
                        strokeWidth={1.8}
                        className="mt-0.5 shrink-0 text-mint-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="border-t border-line pt-5">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-muted uppercase">
                      Próximamente en
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <div className="inline-flex h-14 items-center gap-2.5 rounded-xl border border-line bg-ink/80 px-3">
                        <img
                          src="/brands/appstore.svg"
                          alt="App Store"
                          loading="lazy"
                          decoding="async"
                          className="h-12 w-12 object-cover"
                        />
                        <span className="text-xs font-semibold text-fg">App Store</span>
                      </div>
                      <div className="inline-flex h-14 items-center rounded-xl border border-line bg-ink/80 px-3">
                        <img
                          src="/brands/google.svg"
                          alt="Google Play"
                          loading="lazy"
                          decoding="async"
                          className="h-10 w-36 object-cover"
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      La descarga se va a habilitar junto con la compra online.
                    </p>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas-frecuentes" className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Preguntas frecuentes"
            description="Todo lo que necesitás saber sobre pagos, devoluciones y accesos antes de ir a tu próximo evento."
          />
          <div className="mt-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <SponsorsCarousel sponsors={SPONSORS} />
    </div>
  )
}

export default HomePage
