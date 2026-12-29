import type { Event, EventStatus } from "../types/event"

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  year: "numeric",
})

const shortDateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "short",
  year: "numeric",
})

const timeFormatter = new Intl.DateTimeFormat("es-AR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
})

const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
})

const statusLabels: Record<EventStatus, string> = {
  disponible: "Disponible",
  agotado: "Agotado",
  cancelado: "Cancelado",
}

export const formatEventDate = (date: string) => {
  const eventDate = new Date(date)
  return `${dateFormatter.format(eventDate)} · ${timeFormatter.format(eventDate)}`
}

export const formatEventDay = (date: string) =>
  shortDateFormatter.format(new Date(date))

export const formatEventTime = (date: string) =>
  timeFormatter.format(new Date(date))

export const formatPrice = (price: number) => priceFormatter.format(price)

export const statusLabel = (status: EventStatus) => statusLabels[status]

export const getEventStatus = (
  event: Pick<Event, "isActive" | "availableTickets">,
): EventStatus => {
  if (!event.isActive) return "cancelado"
  if (event.availableTickets <= 0) return "agotado"
  return "disponible"
}
