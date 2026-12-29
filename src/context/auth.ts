import { createContext, useContext } from 'react'

export type User = {
  _id: string
  email: string
  role: 'cliente' | 'organizador' | 'superAdmin'
  username?: string
}

export type AuthContextType = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  register: (credentials: {
    name: string
    email: string
    password: string
  }) => Promise<void>
  verifyEmail: (credentials: { email: string; code: string }) => Promise<void>
  updateProfile: (username: string) => Promise<void>
}

const API_BASE = (
  import.meta.env.VITE_API_URL ??
  'https://eventhub-event-rollingcode-backend.onrender.com'
).replace(/\/+$/, '')

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return context
}

export { API_BASE }
