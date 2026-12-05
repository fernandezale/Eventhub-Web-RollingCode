import type { EventStatus } from "../types/event"

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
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

const isSameDay = (start: Date, end: Date) =>
  start.getFullYear() === end.getFullYear() &&
  start.getMonth() === end.getMonth() &&
  start.getDate() === end.getDate()

export const formatEventDate = (start: Date, end: Date) => {
  const startDate = dateFormatter.format(start)
  const startTime = timeFormatter.format(start)
  const endTime = timeFormatter.format(end)

  if (isSameDay(start, end)) {
    return `${startDate} · ${startTime} a ${endTime}`
  }

  return `${startDate} ${startTime} → ${dateFormatter.format(end)} ${endTime}`
}

export const formatPrice = (price: number) => priceFormatter.format(price)

export const statusLabel = (status: EventStatus) => statusLabels[status]
