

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

<div>
     <SponsorsCarousel sponsors={SPONSORS} />
</div>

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
