import { useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FilterIcon } from '@hugeicons/core-free-icons'
import EventCard from './EventCard'
import type { Event } from '../types/event'
import { SectionHeading, cn } from './ui'

type EventListProps = {
  events: Event[]
  loading?: boolean
  error?: string
  onSelectEvent?: (event: Event) => void
}

const ALL = 'Todos'

const EventsGrid = ({
  events,
  loading = false,
  error = '',
  onSelectEvent,
}: EventListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(events.map((event) => event.category || 'Otros')))
    return [ALL, ...unique]
  }, [events])

  const filteredEvents = useMemo(() => {
    if (selectedCategory === ALL) return events
    return events.filter((event) => (event.category || 'Otros') === selectedCategory)
  }, [events, selectedCategory])

  return (
    <section id="todos-los-eventos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Todos los eventos"
          description="Filtrá por categoría y abrí cada fecha para ver detalle, precio y disponibilidad."
        />

        {loading ? (
          <p className="mt-10 rounded-2xl border border-dashed border-line py-12 text-center text-sm text-muted">
            Cargando eventos…
          </p>
        ) : error ? (
          <p role="alert" className="mt-10 rounded-2xl border border-danger/35 bg-danger/10 py-12 text-center text-sm text-danger">
            {error}
          </p>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
                <HugeiconsIcon icon={FilterIcon} size={15} strokeWidth={1.8} />
                Filtrar
              </span>
              {categories.map((category) => {
                const active = category === selectedCategory
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                      active
                        ? 'border-fg bg-fg text-ink'
                        : 'border-line bg-surface text-muted hover:border-fg/20 hover:text-fg',
                    )}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            {filteredEvents.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredEvents.map((event) => (
                  <EventCard key={event._id} event={event} onClick={onSelectEvent} />
                ))}
              </div>
            ) : (
              <p className="mt-10 rounded-2xl border border-dashed border-line py-12 text-center text-sm text-muted">
                {events.length === 0
                  ? 'Todavía no hay eventos publicados.'
                  : 'Todavía no hay eventos en esta categoría.'}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default EventsGrid
