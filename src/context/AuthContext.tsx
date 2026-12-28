import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextType, type User } from './auth'
import { apiRequest } from '../services/api'
import { updateProfile as updateProfileRequest } from '../services/users.service'

const requestMe = async (signal?: AbortSignal): Promise<User | null> => {
  try {
    const data = await apiRequest<{ user?: User }>('/api/auth/me', {
      signal,
      fallbackMessage: 'No pudimos recuperar tu sesión.',
    })
    return data.user ?? null
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    return null
  }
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
    await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      fallbackMessage: 'No pudimos iniciar sesión. Intentá de nuevo.',
    })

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
      await apiRequest('/api/auth/logout', {
        method: 'POST',
        fallbackMessage: 'No pudimos cerrar la sesión.',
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
    await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        username: credentials.name.trim(),
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      }),
      fallbackMessage: 'No pudimos crear tu cuenta. Intentá de nuevo.',
    })
  }

  const verifyEmail = async (credentials: { email: string; code: string }) => {
    await apiRequest('/api/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({
        email: credentials.email.trim().toLowerCase(),
        code: credentials.code,
      }),
      fallbackMessage: 'No pudimos verificar el código. Intentá de nuevo.',
    })
  }

  const updateProfile = async (username: string) => {
    const data = await updateProfileRequest(username.trim())
    setUser(data.user)
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    register,
    verifyEmail,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
