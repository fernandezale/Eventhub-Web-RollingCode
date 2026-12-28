import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext, API_BASE, type AuthContextType, type User } from './auth'

type ApiError = {
  message?: string
  errors?: Record<string, { msg?: string }>
  msg?: string
}

const getErrorMessage = (error: unknown, fallback: string) => {
  if (!error || typeof error !== 'object') return fallback
  const data = error as ApiError
  const validationError = data.errors
    ? Object.values(data.errors).find((item) => item?.msg)?.msg
    : undefined
  return validationError || data.message || data.msg || fallback
}

const requestMe = async (signal?: AbortSignal): Promise<User | null> => {
  const res = await fetch(`${API_BASE}/api/auth/me`, {
    method: 'GET',
    credentials: 'include',
    signal,
  })

  if (!res.ok) return null
  const data = await res.json()
  return data.user ?? null
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    requestMe(controller.signal)
      .then((nextUser) => {
        setUser(nextUser)
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setUser(null)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(
        getErrorMessage(error, 'No pudimos iniciar sesión. Intentá de nuevo.'),
      )
    }

    let currentUser: User | null
    try {
      currentUser = await requestMe()
    } catch {
      currentUser = null
    }

    if (!currentUser) {
      throw new Error(
        'El inicio de sesión respondió bien, pero no pudimos recuperar tu sesión. Revisá que el backend permita cookies entre dominios.',
      )
    }

    setUser(currentUser)
    setLoading(false)
  }

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // La sesión local se limpia igual aunque el backend no responda.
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
        username: credentials.name.trim(),
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      }),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(
        getErrorMessage(error, 'No pudimos crear tu cuenta. Intentá de nuevo.'),
      )
    }
  }

  const verifyEmail = async (credentials: { email: string; code: string }) => {
    const res = await fetch(`${API_BASE}/api/auth/verify-email`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: credentials.email.trim().toLowerCase(),
        code: credentials.code,
      }),
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(
        getErrorMessage(
          error,
          'No pudimos verificar el código. Intentá de nuevo.',
        ),
      )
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
