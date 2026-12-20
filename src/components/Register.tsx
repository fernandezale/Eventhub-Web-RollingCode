import { useEffect, useRef, useState } from "react"
import type { SubmitEvent } from "react"

export type RegisterCredentials = {
    name: string
    email: string
    password: string
}

export type RegisterProps = {
    onClose: () => void
    onSubmit?: (credentials: RegisterCredentials) => void | Promise<void>
    onLogin?: () => void
}

const Register = ({ onClose, onSubmit, onLogin }: RegisterProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const [showPassword, setShowPassword] = useState(false)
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
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        password: String(data.get("password") ?? ""),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al registrar la cuenta")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="register-title"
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

        <h2 id="register-title" className="pr-10 text-xl font-bold">
          Registrarse
        </h2>
        <p className="mt-1 text-sm text-text-muted">
          Crea una nueva cuenta para comprar entradas.
        </p>

        {/* Los ids usan el prefijo "register-" (y el h2 "register-title") para
            no chocar con los ids equivalentes de Login. */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="register-name" className="mb-1.5 block text-xs font-medium text-text-muted">
                Nombre
              </label>
              <input
                id="register-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Tu nombre"
                className="w-full rounded-xl border border-border-subtle bg-bg-elevated px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
              />
            </div>
          <div>
            <label htmlFor="register-email" className="mb-1.5 block text-xs font-medium text-text-muted">
              Email
            </label>
            <input
              ref={emailRef}
              id="register-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="tu@email.com"
              className="w-full rounded-xl border border-border-subtle bg-bg-elevated px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1.5 block text-xs font-medium text-text-muted"
            >
              Contraseña
            </label>
            <div className="relative">
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                placeholder="Tu contraseña"
                className="w-full rounded-xl border border-border-subtle bg-bg-elevated px-3 py-2.5 pr-10 text-sm text-text-primary placeholder:text-text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                aria-pressed={showPassword}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                  {showPassword && <path d="m3 3 18 18" />}
                </svg>
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-violet-deep py-3 font-semibold text-text-primary transition-colors hover:bg-violet-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40 disabled:opacity-60"
          >
            {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <div className="mt-4 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={() => onLogin?.()}
            className="w-full rounded-xl border border-border-subtle py-2.5 text-sm font-medium text-aqua-light transition-colors hover:border-aqua-light/60 hover:text-cyan-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-light/40"
          >
            ¿Ya tenés cuenta? Volvé para iniciar sesión!
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default Register
