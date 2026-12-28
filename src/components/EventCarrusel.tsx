import { useEffect, useRef, useState, type FC } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import type { Event } from '../types/event'
import EventCard from './EventCard'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { IconButton, SectionHeading } from './ui'

const SPEED = 0.45

interface EventsCarouselProps {
  events: Event[]
  title?: string
  subtitle?: string
  onSelectEvent?: (event: Event) => void
}

export const EventsCarousel: FC<EventsCarouselProps> = ({
  events,
  title = 'Próximas fechas',
  subtitle = 'Recitales, festivales, teatro y ferias. Elegí tu próxima salida y comprá tu entrada.',
  onSelectEvent,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

  const autoplay = !paused && !hovered && !focused && !reduceMotion
  const loopEvents = reduceMotion ? events : [...events, ...events]

  useEffect(() => {
    const el = carouselRef.current
    if (!el || !autoplay) return
    let loopWidth = 0
    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      loopWidth = first ? first.offsetWidth + gap : el.scrollWidth / 2
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (el.firstElementChild) observer.observe(el.firstElementChild)

    const step = () => {
      if (loopWidth > 0) {
        el.scrollLeft += SPEED
        if (el.scrollLeft >= loopWidth) el.scrollLeft -= loopWidth
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => {
      observer.disconnect()
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [autoplay])

  const scrollBy = (amount: number) => {
    setPaused(true)
    carouselRef.current?.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <section id="eventos" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Agendá"
          title={title}
          description={subtitle}
          action={
            <div className="flex gap-2">
              <IconButton label="Ver anteriores" onClick={() => scrollBy(-380)}>
                <HugeiconsIcon icon={ArrowLeft01Icon} size={17} />
              </IconButton>
              <IconButton label="Ver siguientes" onClick={() => scrollBy(380)}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={17} />
              </IconButton>
            </div>
          }
        />

        <div
          ref={carouselRef}
          className="no-scrollbar mt-8 flex gap-5 overflow-x-auto overscroll-x-contain py-1 select-none"
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setHovered(true)
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setHovered(false)
          }}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={() => setFocused(false)}
          onPointerDown={() => setPaused(true)}
          onWheel={() => setPaused(true)}
          onTouchStart={() => setPaused(true)}
        >
          {loopEvents.map((event, index) => (
            <div
              key={`${event._id}-${index}`}
              inert={index >= events.length}
              className="w-68 shrink-0 sm:w-72 lg:w-77"
            >
              <EventCard
                event={event}
                onClick={(selected) => {
                  setPaused(true)
                  onSelectEvent?.(selected)
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
