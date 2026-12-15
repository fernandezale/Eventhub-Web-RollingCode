import { useState, type FC } from 'react';
import { placeholderEvents } from '../data/PlaceholderEvents';
import { EventsCarousel } from '../components/EventCarrusel';
import SponsorsCarousel from '../components/SponsorsCarousel';
import { SPONSORS } from '../data/sponsors';
import type { Event } from '../types/event';
import EventDetail from '../components/EventDetail';
import  EventsGrid  from '../components/EventsGrid';

const FEATURED_EVENTS = placeholderEvents.slice(0, 6);

const HomePage: FC = () => {

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  
  const handleSelectEvent = (event: Event) => {
    setSelectedEvent(event);
  };

  const mainEvent = FEATURED_EVENTS[0];

  return (
    <div className="selection:bg-mint-neon selection:text-bg-base">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-24 lg:pb-28">
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-deep/30 blur-[130px]" />
        <div className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-teal-mint/15 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-wider text-aqua-light uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-mint-neon motion-reduce:animate-none" />
              Ticketing &amp; Community
            </div>

            <h1 className="text-5xl leading-[1.04] font-black tracking-tight sm:text-6xl lg:text-7xl">
              Comprás acá,{' '}
              <span className="bg-linear-to-r from-violet-mid via-cyan-bright to-mint-neon bg-clip-text text-transparent">
                Entrás con la app.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted sm:text-xl">
              Usá el mismo mail y encontrá tu entrada con su QR dinámico al
              instante. Fiestas, festivales y shows en un solo lugar.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#eventos"
                className="rounded-full bg-mint-neon px-7 py-3.5 text-sm font-bold text-bg-base shadow-lg shadow-mint-neon/30 transition-transform hover:scale-105 hover:bg-mint-soft"
              >
                Explorar eventos
              </a>
              <a
                href="#app"
                className="rounded-full border border-border-subtle bg-bg-elevated px-7 py-3.5 text-sm font-semibold text-text-primary transition-colors hover:border-cyan-bright hover:text-cyan-bright"
              >
                Descargá la app
              </a>
            </div>
          </div>

          {/* Evento principal */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-3xl border border-border-subtle bg-bg-surface p-5 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-dashed border-border-subtle pb-3 sm:pb-4">
                <div className="min-w-0">
                  <span className="text-xs font-bold tracking-widest text-mint-neon uppercase">
                    EVENTO PRINCIPAL
                  </span>
                  <h3 className="mt-1 truncate text-base font-extrabold text-text-primary sm:text-lg">
                    {mainEvent.title}
                  </h3>
                  <p className="truncate text-xs text-text-muted">
                    {mainEvent.artist} · {mainEvent.category}
                  </p>
                </div>
                <span className="ml-3 shrink-0 rounded-lg border border-violet-mid/50 bg-violet-deep/40 px-2 py-0.5 text-[10px] font-bold text-mint-soft sm:px-2.5 sm:py-1 sm:text-xs">
                  VIP PASS
                </span>
              </div>

              <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-base p-4 sm:my-6 sm:p-6">
                <div
                  aria-hidden="true"
                  className="grid h-28 w-28 grid-cols-5 gap-1 rounded-xl bg-text-primary p-2 sm:h-36 sm:w-36 sm:gap-1.5 sm:p-3"
                >
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-xs ${
                        [0, 1, 2, 4, 5, 6, 10, 12, 14, 18, 20, 22, 23, 24].includes(i)
                          ? 'bg-bg-base'
                          : 'bg-transparent'
                      }`}
                    />
                  ))}
                </div>
                <span className="mt-2 font-mono text-xs tracking-widest text-cyan-bright sm:mt-3">
                  #EVH-9842-QR
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-text-muted sm:text-xs">
                <span>{mainEvent.location.name}</span>
                <span className="font-semibold text-mint-neon">● QR Activo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EventsCarousel
        events={FEATURED_EVENTS}
        onSelectEvent={handleSelectEvent}
      />
      {selectedEvent && (
        <EventDetail event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}


      <section>
       <EventsGrid onSelectEvent={handleSelectEvent} />
      </section>
      

      <section
        id="como-funciona"
        className="border-y border-border-subtle bg-bg-surface/60 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold tracking-widest text-teal-mint uppercase">
              Simple y seguro
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Así funciona
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'En la web, tu compra',
                desc: 'Elegís tu evento, comprás y te llega la confirmación al instante por mail.',
                accent: 'from-violet-deep to-iris-soft',
              },
              {
                step: '02',
                title: 'En la app, tu entrada',
                desc: 'Descargás la app, entrás con el mismo mail de la compra ¡y listo, tu entrada está ahí!',
                accent: 'from-indigo-blue to-cyan-bright',
              },
              {
                step: '03',
                title: 'En la puerta, tu QR',
                desc: 'Llegás, mostrás tu QR desde la app, lo escanean y entrás sin demoras.',
                accent: 'from-teal-mint to-mint-neon',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-base p-8 transition-colors hover:border-iris-soft"
              >
                <span
                  className={`bg-linear-to-r ${item.accent} bg-clip-text font-mono text-4xl font-black text-transparent`}
                >
                  {item.step}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section id="app" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-linear-to-br from-bg-elevated via-bg-surface to-violet-deep/30 p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-mint-neon/15 blur-[100px]" />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-block rounded-full border border-teal-mint/40 bg-teal-mint/10 px-3.5 py-1 text-xs font-bold tracking-wider text-mint-neon uppercase">
                MOBILE APP
              </span>
              <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                Tu entrada, en la app.
              </h2>
              <p className="mt-4 text-base text-text-muted sm:text-lg">
                Abrí{' '}
                <strong className="text-text-primary">Mis Tickets</strong> y
                encontrá tu QR cuando lo necesites. Transferí entradas a tus
                amigos o revendelas de forma oficial.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-base px-6 py-3.5 text-left transition-all hover:border-mint-neon"
                >
                  <div>
                    <div className="text-[10px] text-text-muted uppercase">
                      Disponible en
                    </div>
                    <div className="text-sm font-bold text-text-primary">
                      Google Play
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-base px-6 py-3.5 text-left transition-all hover:border-mint-neon"
                >
                  <div>
                    <div className="text-[10px] text-text-muted uppercase">
                      Descargalo en
                    </div>
                    <div className="text-sm font-bold text-text-primary">
                      App Store
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SponsorsCarousel sponsors={SPONSORS} />
    </div>
  );
};

export default HomePage;
