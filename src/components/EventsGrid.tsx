import { useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FilterIcon } from '@hugeicons/core-free-icons'
import { placeholderEvents } from '../data/PlaceholderEvents'
import EventCard from './EventCard'
import type { Event } from '../types/event'
import { SectionHeading, cn } from './ui'

type EventListProps = {
  onSelectEvent?: (event: Event) => void
}

const ALL = 'Todos'

const EventsGrid = ({ onSelectEvent }: EventListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(placeholderEvents.map((event) => event.category || 'Otros')))
    return [ALL, ...unique]
  }, [])

  const filteredEvents = useMemo(() => {
    if (selectedCategory === ALL) return placeholderEvents
    return placeholderEvents.filter((event) => (event.category || 'Otros') === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="todos-los-eventos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="La cartelera completa"
          title="Todos los eventos"
          description="Filtrá por lo que te gusta y abrí cada fecha para ver detalle, precio y disponibilidad."
        />

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
            <HugeiconsIcon icon={FilterIcon} size={14} />
            Filtrar
          </span>
          {categories.map((category) => {
            const active = category === selectedCategory
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                  active
                    ? 'border-gold bg-gold text-ink'
                    : 'border-line bg-surface text-muted hover:border-gold/50 hover:text-cream',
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
            Todavía no hay eventos en esta categoría.
          </p>
        )}
      </div>
    </section>
  )
}

export default EventsGrid
