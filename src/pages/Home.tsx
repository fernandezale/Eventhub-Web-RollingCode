import { useState, type CSSProperties, type FC } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Location01Icon,
  Mail01Icon,
  QrCodeIcon,
  SparklesIcon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import { placeholderEvents } from '../data/PlaceholderEvents'
import { EventsCarousel } from '../components/EventCarrusel'
import SponsorsCarousel from '../components/SponsorsCarousel'
import { SPONSORS } from '../data/sponsors'
import type { Event } from '../types/event'
import EventDetail from '../components/EventDetail'
import EventsGrid from '../components/EventsGrid'
import { formatEventDate, formatPrice } from '../utils/eventFormatters'
import { Badge, Button, SectionHeading } from '../components/ui'
import BlurText from '../components/reactbits/BlurText'
import TearTicket from '../components/reactbits/TearTicket'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import TiltedCard from '../components/reactbits/TiltedCard'
import CountUp from '../components/reactbits/CountUp'
import Noise from '../components/reactbits/Noise'

const FEATURED_EVENTS = placeholderEvents.slice(0, 6)

const STEPS = [
  {
    step: '01',
    title: 'Elegí tu fecha',
    desc: 'Recorré la cartelera, filtrá por lo que te gusta y mirá el detalle de cada evento.',
  },
  {
    step: '02',
    title: 'Comprá en dos minutos',
    desc: 'Elegís tus entradas y recibís la confirmación en tu mail al instante.',
  },
  {
    step: '03',
    title: 'Entrá con tu QR',
    desc: 'Mostrás tu entrada desde el celular en la puerta y pasás sin demoras.',
  },
]

const HomePage: FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const mainEvent = placeholderEvents[0]

  const handleSelectEvent = (event: Event) => setSelectedEvent(event)

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-line/70 pt-10 pb-16 sm:pt-14 lg:pt-20 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-berry/25 blur-[130px]" />
          <div className="absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        </div>
        <Noise opacity={0.07} size={0.9} blendMode="overlay" className="opacity-70" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <Badge tone="gold" className="mb-6">
              <HugeiconsIcon icon={SparklesIcon} size={13} />
              Agenda 2027 · Rosario y alrededores
            </Badge>

            <h1 className="font-display text-5xl leading-[0.96] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
              <BlurText
                text="La noche empieza"
                animateBy="words"
                direction="bottom"
                delay={140}
                trigger="load"
                blur={8}
                className="justify-start font-display text-5xl leading-[0.96] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl"
              />
              <span className="mt-1 block font-serif text-[1.12em] leading-[0.9] font-normal tracking-tight text-gold italic">
                cuando vos decís.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Recitales, festivales, teatro y ferias en un solo lugar. Comprá tu
              entrada online y llevala siempre en el celular.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#eventos"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-berry px-6 text-sm font-semibold text-cream shadow-glow transition-colors hover:bg-berry-dark"
              >
                Explorar eventos
                <HugeiconsIcon icon={ArrowRight01Icon} size={17} />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex h-12 items-center rounded-full border border-line bg-elevated/60 px-6 text-sm font-semibold text-cream transition-colors hover:border-gold/50 hover:text-gold"
              >
                Cómo funciona
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-line/60 pt-7">
              <div>
                <dt className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                  Eventos activos
                </dt>
                <dd className="mt-0.5 font-display text-3xl font-bold text-cream">
                  <CountUp to={120} suffix="+" duration={1.8} />
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                  Venues aliados
                </dt>
                <dd className="mt-0.5 font-display text-3xl font-bold text-cream">
                  <CountUp to={38} duration={1.8} />
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                  Entradas emitidas
                </dt>
                <dd className="mt-0.5 font-display text-3xl font-bold text-cream">
                  <CountUp to={12} suffix="k" duration={1.8} />
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[460px]">
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-berry/20 via-transparent to-gold/10 blur-2xl" />
              <TearTicket
                width={460}
                height={280}
                stubSize={118}
                radius={20}
                border
                borderColor="rgba(242,178,99,0.35)"
                background="#160d1b"
                color="#f7f0e4"
                stubBackground="#e11d5b"
                image={mainEvent.image}
                imageAlt={mainEvent.title}
                scrim
                ariaLabel="Rasgar el talón de la entrada destacada"
                stub={
                  <div className="flex h-full flex-col items-center justify-center gap-2 px-3 text-center text-cream">
                    <HugeiconsIcon icon={Ticket01Icon} size={22} />
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase">
                      Admit one
                    </span>
                    <span className="font-serif text-lg italic">TICKETO</span>
                    <span className="font-mono text-[9px] tracking-widest opacity-80">
                      #EVH-001
                    </span>
                  </div>
                }
              >
                <div className="flex h-full flex-col justify-end p-5">
                  <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/45 bg-ink/75 px-2.5 py-1 text-[10px] font-bold tracking-widest text-gold uppercase backdrop-blur-sm">
                    Evento destacado
                  </span>
                  <h2 className="font-display text-2xl leading-tight font-bold text-cream">
                    {mainEvent.title}
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-cream/85">
                    <HugeiconsIcon icon={Calendar03Icon} size={14} />
                    {formatEventDate(mainEvent.date)}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-cream/85">
                    <HugeiconsIcon icon={Location01Icon} size={14} />
                    {mainEvent.location.split(',')[0]}
                  </p>
                  <p className="mt-3 font-display text-xl font-bold text-gold">
                    {formatPrice(mainEvent.price)}
                  </p>
                </div>
              </TearTicket>
              <p className="mt-4 text-center text-xs text-muted/80">
                Arrastrá el talón para desprenderlo ✦
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker editorial */}
      <div className="border-b border-line/70 bg-berry py-3 text-cream">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 font-display text-sm font-semibold tracking-widest uppercase">
            {Array.from({ length: 2 }).flatMap((_, copy) =>
              ['Recitales', 'Festivales', 'Teatro', 'Ferias', 'Stand up', 'Electrónica', 'Comunidad'].map(
                (item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-8">
                    {item}
                    <span aria-hidden="true" className="text-gold">✦</span>
                  </span>
                ),
              ),
            )}
          </div>
        </div>
      </div>

      <EventsCarousel events={FEATURED_EVENTS} onSelectEvent={handleSelectEvent} />

      {selectedEvent ? (
        <EventDetail event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      ) : null}

      <EventsGrid onSelectEvent={handleSelectEvent} />

      {/* Cómo funciona */}
      <section
        id="como-funciona"
        className="relative border-y border-line/70 bg-surface/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple y seguro"
            title="Así funciona"
            description="De la cartelera a la puerta del evento, sin vueltas."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((item) => (
              <SpotlightCard
                key={item.step}
                theme="dark"
                spotlightColor="#f2b263"
                intensity={0.16}
                borderGlow={0.45}
                className="!rounded-2xl !p-6"
                style={
                  {
                    '--spotlight-card-surface': '#160d1b',
                    '--spotlight-card-border': '#3a2942',
                    '--spotlight-card-shadow': 'none',
                  } as CSSProperties
                }
              >
                <span className="font-serif text-4xl text-gold italic">{item.step}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-cream">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Banner app */}
      <section id="app" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-elevated via-surface to-berry-dark/30 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14">
            <div>
              <Badge tone="mint" className="mb-4">
                <HugeiconsIcon icon={Mail01Icon} size={13} />
                Tu entrada, siempre a mano
              </Badge>
              <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl">
                Compraste, te llegó al mail.
                <span className="block font-serif font-normal text-gold italic">
                  Y también al celular.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Guardá tu QR en el teléfono y mostralo en la puerta. Sin
                imprimir, sin filas, sin buscar mails a las apuradas.
              </p>

              <ul className="mt-6 grid gap-2.5 text-sm text-cream/90 sm:grid-cols-2">
                {[
                  'QR dinámico en cada entrada',
                  'Confirmación instantánea por mail',
                  'Transferí entradas a amigos',
                  'Recordatorios antes del evento',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={17} className="shrink-0 text-mint" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button variant="secondary" type="button" disabled>
                  Próximamente en Google Play
                </Button>
                <Button variant="ghost" type="button" disabled>
                  Próximamente en App Store
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <TiltedCard
                imageSrc="/images/events/event-11.webp"
                altText="Festival de música electrónica"
                containerHeight={390}
                containerWidth={310}
                imageHeight={390}
                imageWidth={310}
                scaleOnHover={1.03}
                rotateAmplitude={7}
                showTooltip={false}
                displayOverlayContent
                overlayContent={
                  <div className="flex h-full w-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <Badge tone="gold">TICKETO PASS</Badge>
                      <span className="rounded-full bg-berry px-2.5 py-1 font-mono text-[10px] font-bold text-cream">
                        #0042
                      </span>
                    </div>
                    <div className="mx-auto grid size-32 place-items-center rounded-2xl bg-cream p-3 text-ink shadow-card">
                      <HugeiconsIcon icon={QrCodeIcon} size={100} strokeWidth={1.4} />
                    </div>
                    <div className="rounded-xl bg-ink/70 p-3 backdrop-blur-md">
                      <p className="text-[10px] tracking-widest text-gold uppercase">
                        Festival electrónico del sur
                      </p>
                      <p className="mt-0.5 text-xs text-cream/85">Sáb 14 · 22:00 · Predio Costanera</p>
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <SponsorsCarousel sponsors={SPONSORS} />
    </div>
  )
}

export default HomePage
