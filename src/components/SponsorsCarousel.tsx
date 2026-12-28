import type { FC } from 'react'
import type { Sponsor } from '../types/event'
import LogoLoop, { type LogoItem } from './reactbits/LogoLoop'
import { SectionHeading, cn } from './ui'

interface SponsorsCarouselProps {
  sponsors: Sponsor[]
}

const SLOT_CLASS = 'flex h-16 w-56 shrink-0 items-center justify-center'

const SponsorsCarousel: FC<SponsorsCarouselProps> = ({ sponsors }) => {
  const logos: LogoItem[] = sponsors.map((sponsor) =>
    sponsor.logo
      ? {
          node: (
            <span className={SLOT_CLASS}>
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-14 w-auto max-w-full object-contain"
              />
            </span>
          ),
          ariaLabel: sponsor.name,
        }
      : {
          node: (
            <span
              className={cn(
                SLOT_CLASS,
                'text-center text-base leading-tight font-extrabold tracking-[0.12em] text-aqua-accent/85 uppercase sm:text-lg',
              )}
            >
              {sponsor.name}
            </span>
          ),
          ariaLabel: sponsor.name,
        },
  )

  return (
    <section className="border-t border-line py-16 sm:py-20" aria-label="Marcas y venues">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          title="Marcas y venues"
          description="Las marcas y espacios que acompañan la cartelera de Ticketo."
        />
      </div>

      <div className="mt-10">
        <LogoLoop
          logos={logos}
          speed={38}
          gap={48}
          logoHeight={56}
          fadeOut
          fadeOutWidth={0.13}
          fadeOutColor="#0a0a0a"
          pauseOnHover
          scaleOnHover={false}
          ariaLabel="Marcas y venues de Ticketo"
        />
      </div>
    </section>
  )
}

export default SponsorsCarousel
