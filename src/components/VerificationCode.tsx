import { useEffect, useRef, useState } from "react"
import type { SubmitEvent } from "react"

export type VerificationCredentials = {
    email: string
    code: string
}

export type VerificationProps = {
    onClose: () => void
    onSubmit?: (credentials: VerificationCredentials) => void | Promise<void>
    onLogin?: () => void
    defaultEmail?: string
}

const VerificationCode = ({ onClose, onSubmit, onLogin, defaultEmail }: VerificationProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    emailRef.current?.focus()
  }, [])

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return
    const data = new FormData(e.currentTarget)
    setError("")
    setIsSubmitting(true)
    try {
      await onSubmit?.({
        email: String(data.get("email") ?? ""),
        code: String(data.get("code") ?? ""),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al verificar el email")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="verification-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      className="m-auto max-h-[92vh] w-[min(26rem,92vw)] overflow-y-auto rounded-2xl border border-border-subtle bg-bg-surface p-0 text-text-primary backdrop:bg-bg-base/70 backdrop:backdrop-blur-md"
    >
      <div className="relative p-6">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-10 rounded-full bg-bg-elevated/80 p-2 text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <h2 id="verification-title" className="pr-10 text-xl font-bold">
          Verificación de Código
        </h2>
        <p className="mt-1 text-sm text-text-muted">
          Ingresa el código de verificación que se ha enviado a tu correo.
        </p>

        {/* Los ids usan el prefijo "verification-" (y el h2 "verification-title") para
            no chocar con los ids equivalentes de Login. */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="verification-code" className="mb-1.5 block text-xs font-medium text-text-muted">
                Código de Verificación
              </label>
              <input
                id="verification-code"
                name="code"
                type="text"
                required
                autoComplete="off"
                placeholder="Ingresa el código"
                className="w-full rounded-xl border border-border-subtle bg-bg-elevated px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
              />
            </div>
          <div>
            <label htmlFor="verification-email" className="mb-1.5 block text-xs font-medium text-text-muted">
              Email
            </label>
            <input
              ref={emailRef}
              id="verification-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="tu@email.com"
              defaultValue={defaultEmail ?? ''}
              className="w-full rounded-xl border border-border-subtle bg-bg-elevated px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-violet-deep py-3 font-semibold text-text-primary transition-colors hover:bg-violet-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40 disabled:opacity-60">
            {isSubmitting ? "Verificando..." : "Ingresar Código"}
          </button>
        </form>

        <div className="mt-4 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={() => onLogin?.()}
            className="w-full rounded-xl border border-border-subtle py-2.5 text-sm font-medium text-aqua-light transition-colors hover:border-aqua-light/60 hover:text-cyan-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
          >
            ¿Ya ingresaste el código? Volvé para iniciar sesión!
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default VerificationCode