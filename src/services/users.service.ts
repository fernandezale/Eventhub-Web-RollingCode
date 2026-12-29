import { apiRequest } from './api'
import type { User } from '../context/auth'

export type UserRecord = User & {
  emailVerified?: boolean
  createdAt?: string
  updatedAt?: string
}

export const getUsers = (signal?: AbortSignal) =>
  apiRequest<{ ok: boolean; users: UserRecord[] }>('/api/users', {
    signal,
    fallbackMessage: 'No pudimos cargar los usuarios.',
  })

export const updateProfile = (username: string) =>
  apiRequest<{ ok: boolean; message?: string; user: User }>(
    '/api/users/profile',
    {
      method: 'PATCH',
      body: JSON.stringify({ username }),
      fallbackMessage: 'No pudimos actualizar tu perfil.',
    },
  )

export const changeUserRole = (userId: string, role: User['role']) =>
  apiRequest<{ ok: boolean; message?: string; user: UserRecord }>(
    `/api/users/${userId}/role`,
    {
      method: 'PATCH',
      body: JSON.stringify({ role }),
      fallbackMessage: 'No pudimos cambiar el rol del usuario.',
    },
  )
