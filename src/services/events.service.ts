import { apiRequest } from './api'
import type { Event } from '../types/event'

export type EventPayload = {
  title: string
  description?: string
  category?: string
  location: string
  date: string
  price: number
  capacity: number
  availableTickets: number
  image?: string
}

type EventsQuery = {
  page?: number
  limit?: number
  search?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  dateFrom?: string
  dateTo?: string
  sort?: 'date' | 'price' | 'title' | 'createdAt'
  order?: 'asc' | 'desc'
}

type EventsResponse = {
  ok: boolean
  total: number
  page: number
  limit: number
  pages: number
  hasNextPage: boolean
  hasPrevPage: boolean
  events: Event[]
}

export const getEvents = (query: EventsQuery = {}, signal?: AbortSignal) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== '') params.set(key, String(value))
  })
  const search = params.toString()

  return apiRequest<EventsResponse>(`/api/events${search ? `?${search}` : ''}`, {
    signal,
    fallbackMessage: 'No pudimos cargar los eventos.',
  })
}

export const getEventById = (eventId: string, signal?: AbortSignal) =>
  apiRequest<{ ok: boolean; event: Event }>(`/api/events/${eventId}`, {
    signal,
    fallbackMessage: 'No pudimos cargar el evento.',
  })

export const getEventsByOrganizer = (
  organizerId: string,
  signal?: AbortSignal,
) =>
  apiRequest<{ ok: boolean; events: Event[] }>(
    `/api/events/organizer/${organizerId}`,
    {
      signal,
      fallbackMessage: 'No pudimos cargar tus eventos.',
    },
  )

export const createEvent = (payload: EventPayload) =>
  apiRequest<{ ok: boolean; event: Event }>('/api/events', {
    method: 'POST',
    body: JSON.stringify(payload),
    fallbackMessage: 'No pudimos crear el evento.',
  })

export const updateEvent = (eventId: string, payload: EventPayload) =>
  apiRequest<{ ok: boolean; event: Event }>(`/api/events/${eventId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
    fallbackMessage: 'No pudimos actualizar el evento.',
  })

export const deleteEvent = (eventId: string) =>
  apiRequest<{ ok: boolean; event: Event }>(`/api/events/${eventId}`, {
    method: 'DELETE',
    fallbackMessage: 'No pudimos eliminar el evento.',
  })

export const uploadEventImage = (eventId: string, file: File) => {
  const formData = new FormData()
  formData.append('image', file)

  return apiRequest<{ ok: boolean; message?: string; event: Event }>(
    `/api/upload/${eventId}`,
    {
      method: 'PUT',
      body: formData,
      fallbackMessage: 'No pudimos subir la imagen del evento.',
    },
  )
}
