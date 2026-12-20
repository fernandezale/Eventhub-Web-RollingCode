import type { FC } from "react"
import type { Sponsor } from "../types/event"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

interface SponsorsCarouselProps {
  sponsors: Sponsor[]
}

const SponsorsCarousel: FC<SponsorsCarouselProps> = ({ sponsors }) => {
  const reduceMotion = usePrefersReducedMotion()
  const copies = reduceMotion ? [0] : [0, 1]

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

      <div
        className={
          reduceMotion
            ? "no-scrollbar relative mt-10 flex overflow-x-auto"
            : "relative mt-10 flex overflow-hidden"
        }
      >
        <div
          className={
            reduceMotion
              ? "flex items-center whitespace-nowrap"
              : "animate-marquee flex items-center whitespace-nowrap"
          }
        >
          {copies.map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {sponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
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
          ))}
        </div>
      </div>
    </section>
  )
}

export default SponsorsCarousel
