import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AuthContext, API_BASE, type AuthContextType, type User } from './auth'

type ApiError = {
  message?: string
  errors?: Record<string, { msg?: string }>
}

const getErrorMessage = (error: unknown, fallback: string) => {
  if (!error || typeof error !== 'object') return fallback
  const data = error as ApiError
  const validationError = data.errors
    ? Object.values(data.errors).find((item) => item?.msg)?.msg
    : undefined
  return validationError || data.message || fallback
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const mounted = useRef(true)

  const fetchUser = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })

      if (res.ok) {
        const data = await res.json()
        if (mounted.current && data.user) setUser(data.user)
      } else {
        if (mounted.current) setUser(null)
      }
    } catch {
      if (mounted.current) setUser(null)
    } finally {
      if (mounted.current) setLoading(false)
    }
  }

  useEffect(() => {
    mounted.current = true

    const handleLoad = async () => {
      await fetchUser()
    }

    handleLoad()

    return () => {
      mounted.current = false
    }
  }, [])

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(getErrorMessage(error, 'Error al iniciar sesión'))
    }

    // Refrescar sesión para obtener el usuario y su rol
    await fetchUser()
  }

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // Aunque falle la red, limpiamos la sesión local para reflejar el logout en la UI.
    } finally {
      setUser(null)
      setLoading(false)
    }
  }

  const register = async (credentials: {
    name: string
    email: string
    password: string
  }) => {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: credentials.name,
        email: credentials.email,
        password: credentials.password,
      }),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(getErrorMessage(error, 'Error al registrar la cuenta'))
    }
  }

  const verifyEmail = async (credentials: { email: string; code: string }) => {
    const res = await fetch(`${API_BASE}/api/auth/verify-email`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(getErrorMessage(error, 'Error al verificar el email'))
    }
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    register,
    verifyEmail,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
