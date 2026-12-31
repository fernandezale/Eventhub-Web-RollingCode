import { apiRequest } from './api'

export type ConciergeEvent = {
  _id: string
  title: string
  date: string
  location: string
  category?: string
  price: number
}

export type ConciergeResponse = {
  ok: boolean
  message: string
  events: ConciergeEvent[]
}

export const sendConciergeMessage = (message: string, signal?: AbortSignal) =>
  apiRequest<ConciergeResponse>('/api/concierge', {
    method: 'POST',
    body: JSON.stringify({ message }),
    signal,
    fallbackMessage:
      'No pudimos conectar con el concierge. Probá de nuevo en unos minutos.',
  })
