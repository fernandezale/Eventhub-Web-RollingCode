import { Navigate } from 'react-router'
import { useAuth } from '../context/auth'

interface ProtectedRouteProps {
  allowedRoles: ('cliente' | 'organizador' | 'superAdmin')[]
  children: React.ReactNode
}

/**
 * Wrapper para rutas protegidas.
 * - Verifica que exista un usuario autenticado (estado cargado desde /api/auth/me).
 * - Verifica que el rol del usuario esté incluido en allowedRoles.
 * - Si no está autenticado o no tiene permiso, redirige a "/" (inicio).
 *
 * TODO: Mientras no exista sesión real, se basa en AuthContext que consulta
 * GET /api/auth/me (cookie httpOnly 'token' enviada con credentials: 'include').
 */
export const ProtectedRoute = ({
  allowedRoles,
  children,
}: ProtectedRouteProps) => {
  const { user, loading } = useAuth()

  // Mientras se valida la sesión, no renderizamos nada para evitar parpadeo
  // ni redirecciones prematuras antes de conocer el usuario.
  if (loading) {
    return null
  }

  if (!user) {
    return <Navigate replace to="/" />
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate replace to="/" />
  }

  return <>{children}</>
}
