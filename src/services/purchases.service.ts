import { apiRequest } from './api'

export type PurchaseStatus = 'pending' | 'completed' | 'cancelled'

export type PurchaseEvent = {
  _id: string
  title: string
  date: string
  location: string
  price: number
  image?: string
}

export type Purchase = {
  _id: string
  event: PurchaseEvent | null
  quantity: number
  totalPrice: number
  status: PurchaseStatus
  createdAt: string
}

export const getMyPurchases = (signal?: AbortSignal) =>
  apiRequest<{ ok: boolean; purchases: Purchase[] }>('/api/purchases/me', {
    signal,
    fallbackMessage: 'No pudimos obtener tus compras.',
  })

export const createPurchase = (payload: { eventId: string; quantity: number }) =>
  apiRequest<{ ok: boolean; message?: string }>('/api/purchases', {
    method: 'POST',
    body: JSON.stringify(payload),
    fallbackMessage: 'No pudimos completar la compra.',
  })

export const cancelPurchase = (purchaseId: string) =>
  apiRequest<{ ok: boolean; message?: string }>(
    `/api/purchases/${purchaseId}/cancel`,
    {
      method: 'PATCH',
      fallbackMessage: 'No pudimos cancelar la compra.',
    },
  )
