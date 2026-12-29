import { useEffect, useRef, useState, type FC } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import type { Event } from '../types/event'
import EventCard from './EventCard'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { IconButton, SectionHeading } from './ui'

const SPEED = 0.75
const RESUME_DELAY = 2600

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
  const resumeTimerRef = useRef<number | null>(null)
  const [cooldown, setCooldown] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(true)
  const reduceMotion = usePrefersReducedMotion()

  const autoplay = inView && !cooldown && !hovered && !focused && !reduceMotion
  const loopEvents = reduceMotion ? events : [...events, ...events]

  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(
    () => () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    },
    [],
  )

  const pauseBriefly = () => {
    setCooldown(true)
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(
      () => setCooldown(false),
      RESUME_DELAY,
    )
  }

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

    let rafId = 0
    let last = 0
    const step = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16.67
      last = now
      if (loopWidth > 0) {
        const next = el.scrollLeft + SPEED * (dt / 16.67)
        el.scrollLeft = next >= loopWidth ? next - loopWidth : next
      }
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [autoplay])

  const scrollBy = (amount: number) => {
    pauseBriefly()
    carouselRef.current?.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <section id="eventos" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={title}
          description={subtitle}
          action={
            <div className="flex gap-2">
              <IconButton label="Ver anteriores" onClick={() => scrollBy(-380)}>
                <HugeiconsIcon icon={ArrowLeft01Icon} size={17} strokeWidth={1.8} />
              </IconButton>
              <IconButton label="Ver siguientes" onClick={() => scrollBy(380)}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.8} />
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
          onPointerDown={pauseBriefly}
          onWheel={() => {
            if (!reduceMotion) pauseBriefly()
          }}
          onTouchStart={() => {
            if (!reduceMotion) pauseBriefly()
          }}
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
                  pauseBriefly()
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
