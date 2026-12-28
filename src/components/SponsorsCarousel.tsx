import type { FC } from 'react'
import type { Sponsor } from '../types/event'
import LogoLoop from './reactbits/LogoLoop'

interface SponsorsCarouselProps {
  sponsors: Sponsor[]
}

const SponsorsCarousel: FC<SponsorsCarouselProps> = ({ sponsors }) => {
  const logos = sponsors.map((sponsor) => ({
    node: (
      <div className="flex min-w-44 flex-col items-center justify-center px-4 text-center">
        <span className="font-display text-xl font-extrabold tracking-tight text-cream">
          {sponsor.name}
        </span>
        <span className="mt-0.5 text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">
          {sponsor.category}
        </span>
      </div>
    ),
    ariaLabel: sponsor.name,
  }))

  return (
    <section className="border-t border-line/70 py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="font-serif text-base text-gold italic">Nos acompañan</span>
        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Marcas que hacen la escena
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
          Bebidas, venues y marcas que acompañan cada fecha.
        </p>
      </div>

      <div className="mt-9">
        <LogoLoop
          logos={logos}
          speed={45}
          gap={28}
          logoHeight={64}
          fadeOut
          fadeOutColor="#0c0710"
          pauseOnHover
          scaleOnHover
          ariaLabel="Sponsors de TICKETO"
        />
      </div>
    </section>
  )
}

export default SponsorsCarousel
