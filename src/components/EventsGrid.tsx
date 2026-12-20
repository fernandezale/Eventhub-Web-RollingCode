// EventList.tsx
import { useMemo, useState } from "react"
import { placeholderEvents } from "../data/PlaceholderEvents"
import EventCard from "../components/EventCard"
import type { Event } from "../types/event"



type EventListProps = {
  onSelectEvent?: (event: Event) => void
}

const ALL = "Todos"

const EventList = ({ onSelectEvent }: EventListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL)

  /*extraigo categorias*/
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(placeholderEvents.map((e) => e.category ?? "Otros"))
    )
    return [ALL, ...unique]
  }, [])

  /*eventos para filtrar*/
  const filteredEvents = useMemo(() => {
    if (selectedCategory === ALL) return placeholderEvents
    return placeholderEvents.filter(
      (e) => (e.category ?? "Otros") === selectedCategory
    )
  }, [selectedCategory])

  return (
    <section className="pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Todos los eventos
          </h2>
          <p className="mt-2 max-w-xl text-base text-text-muted">
            Explorá la cartelera completa y filtrá por categoría para encontrar tu próxima fecha.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* los filtros */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = category === selectedCategory
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "border-aqua-light bg-aqua-light/10 text-aqua-light"
                      : "border-border-subtle bg-bg-surface text-text-muted hover:border-aqua-light/60 hover:text-text-primary"
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event._id}
                  event={event}
                  onClick={onSelectEvent}
                />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-text-muted">
              No hay eventos en esta categoría.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default EventList