
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { EventsCarousel } from '../components/EventsCarousel'; 
import { Event } from '../types/event';

const UPCOMING_EVENTS: Event[] = [
  {
    id: '1',
    month: 'ABR',
    day: '02',
    title: 'ULTRA BUENOS AIRES 2027 — DÍA 1 & 2',
    artist: 'ULTRA WORLDWIDE',
    venue: 'Acceso Punta Carrasco',
    city: 'BUENOS AIRES',
    imageUrl:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    tag: 'FESTIVAL',
  },
  {
    id: '2',
    month: 'DIC',
    day: '05',
    title: 'SUNRISE OPEN AIR EPISODE 7',
    artist: 'PAUL VAN DYK & FERRY CORSTEN',
    venue: 'Oasis Punta Carrasco',
    city: 'CABA',
    imageUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    month: 'ENE',
    day: '02',
    title: 'SOLOMUN — MUTE CLUB DE MAR',
    artist: 'SOLOMUN',
    venue: 'Mute, Club de Mar',
    city: 'MAR DEL PLATA',
    imageUrl:
      'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&w=800&q=80',
    tag: 'ÚLTIMAS ENTRADAS',
  },
  {
    id: '4',
    month: 'DIC',
    day: '31',
    title: 'SOLOMUN MENDOZA NYE',
    artist: 'SOLOMUN',
    venue: 'Teatro Griego Frank Romero Day',
    city: 'MENDOZA',
    imageUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    month: 'ENE',
    day: '16',
    title: 'ARGY & MORTEN — SUMMER EDITION',
    artist: 'ARGY & MORTEN',
    venue: 'Mute, Club de Mar',
    city: 'MAR DEL PLATA',
    imageUrl:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
  },
];

const SPONSORS = [
  { name: 'SMIRNOFF', category: 'Bebidas' },
  { name: 'RED BULL', category: 'Energizantes' },
  { name: 'JÄGERMEISTER', category: 'Bebidas' },
  { name: 'HEINEKEN', category: 'Cerveza' },
  { name: 'MOVISTAR ARENA', category: 'Venue' },
  { name: 'PUNTA CARRASCO', category: 'Venue' },
  { name: 'MUTE CLUB DE MAR', category: 'Venue' },
  { name: 'SPOTIFY', category: 'Música' },
];

export const HomePage: React.FC = () => {
  const handleSelectEvent = (event: Event) => {
    console.log('Evento seleccionado:', event);
  };

  const mainEvent = UPCOMING_EVENTS[0];

  return (
    <div className="min-h-screen bg-bg-base text-text-primary selection:bg-mint-neon selection:text-bg-base">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border-subtle pt-14 pb-20 lg:pt-24 lg:pb-28">
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-deep/30 blur-[130px]" />
          <div className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-teal-mint/15 blur-[140px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-wider text-aqua-light uppercase">
                <span className="h-2 w-2 animate-pulse rounded-full bg-mint-neon" />
                Ticketing &amp; Community
              </div>

              <h1 className="text-5xl leading-[1.04] font-black tracking-tight sm:text-6xl lg:text-7xl">
                Comprás acá,{' '}
                <span className="bg-gradient-to-r from-violet-mid via-cyan-bright to-mint-neon bg-clip-text text-transparent">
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
                  className="rounded-full bg-mint-neon px-7 py-3.5 text-sm font-bold text-bg-base shadow-[0_0_25px_rgba(128,255,219,0.3)] transition-transform hover:scale-105 hover:bg-mint-soft"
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
              <div className="relative mx-auto max-w-sm rounded-3xl border border-border-subtle bg-bg-surface p-6 shadow-2xl">
                {mainEvent.tag && (
                  <span className="absolute -top-3 left-6 rounded-full bg-mint-neon px-3 py-1 text-[10px] font-black tracking-widest text-bg-base uppercase">
                    {mainEvent.tag}
                  </span>
                )}

                <div className="flex items-center justify-between border-b border-dashed border-border-subtle pb-4">
                  <div className="min-w-0">
                    <span className="text-xs font-bold tracking-widest text-mint-neon uppercase">
                      EVENTO PRINCIPAL
                    </span>
                    <h3 className="mt-1 truncate text-lg font-extrabold text-text-primary">
                      {mainEvent.title}
                    </h3>
                    <p className="truncate text-xs text-text-muted">
                      {mainEvent.day} {mainEvent.month} · {mainEvent.venue}
                    </p>
                  </div>
                  <span className="ml-3 shrink-0 rounded-lg border border-violet-mid/50 bg-violet-deep/40 px-2.5 py-1 text-xs font-bold text-mint-soft">
                    VIP PASS
                  </span>
                </div>

                <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-base p-6">
                  <div className="grid h-36 w-36 grid-cols-5 gap-1.5 rounded-xl bg-text-primary p-3">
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
                  <span className="mt-3 font-mono text-xs tracking-widest text-cyan-bright">
                    #EVH-9842-QR
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{mainEvent.city}</span>
                  <span className="font-semibold text-mint-neon">● QR Activo</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      
        <EventsCarousel
          events={UPCOMING_EVENTS}
          onSelectEvent={handleSelectEvent}
        />

        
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
                    className={`bg-gradient-to-r ${item.accent} bg-clip-text font-mono text-4xl font-black text-transparent`}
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

        {/* Banner*/}
        <section id="app" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-bg-elevated via-bg-surface to-violet-deep/30 p-8 sm:p-12 lg:p-16">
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
                  <button className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-base px-6 py-3.5 text-left transition-all hover:border-mint-neon">
                    <div>
                      <div className="text-[10px] text-text-muted uppercase">
                        Disponible en
                      </div>
                      <div className="text-sm font-bold text-text-primary">
                        Google Play
                      </div>
                    </div>
                  </button>
                  <button className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-base px-6 py-3.5 text-left transition-all hover:border-mint-neon">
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
      </main>

      <Footer />
    </div>
  );
};

interface SponsorsCarouselProps {
  sponsors: { name: string; category: string }[];
}

const SponsorsCarousel: React.FC<SponsorsCarouselProps> = ({ sponsors }) => {
  const loop = [...sponsors, ...sponsors];

  return (
    <section className="border-t border-border-subtle bg-bg-base py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="text-xs font-bold tracking-[0.2em] text-teal-mint uppercase">
          Nuestros sponsors
        </span>
        <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          Marcas que hacen la escena
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-text-muted">
          Bebidas, venues y marcas que acompañan cada fecha.
        </p>
      </div>

      <div className="relative mt-10 flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {loop.map((sponsor, idx) => (
            <div
              key={idx}
              className="flex h-20 w-48 shrink-0 flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-surface transition-colors hover:border-mint-neon/60"
            >
              <span className="text-lg font-black tracking-tight text-text-primary">
                {sponsor.name}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold tracking-widest text-text-muted uppercase">
                {sponsor.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePage;