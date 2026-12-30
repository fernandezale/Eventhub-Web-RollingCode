import { API_BASE } from '../context/auth'

type ApiValidationError = {
  msg?: string
}

type ApiErrorResponse = {
  message?: string
  msg?: string
  errors?: Record<string, ApiValidationError>
}

const getApiErrorMessage = (error: unknown, fallback: string) => {
  if (!error || typeof error !== 'object') return fallback
  const data = error as ApiErrorResponse
  const validationError = data.errors
    ? Object.values(data.errors).find((item) => item?.msg)?.msg
    : undefined
  return validationError || data.message || data.msg || fallback
}

type ApiRequestOptions = RequestInit & {
  fallbackMessage?: string
}

export const apiRequest = async <T = unknown>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> => {
  const {
    fallbackMessage = 'No pudimos completar la solicitud. Intentá de nuevo.',
    ...requestOptions
  } = options

  // Con FormData dejamos que el navegador arme el Content-Type con su boundary.
  const isFormData = requestOptions.body instanceof FormData

  let res: Response
  try {
    res = await fetch(`${API_BASE}${path}`, {
      credentials: 'include',
      ...requestOptions,
      headers: {
        ...(requestOptions.body && !isFormData
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...requestOptions.headers,
      },
    })
  } catch (error) {
    // Los pedidos cancelados se ignoran; el resto se muestra como error de conexión.
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new Error(fallbackMessage, { cause: error })
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(getApiErrorMessage(error, fallbackMessage))
  }

  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}
