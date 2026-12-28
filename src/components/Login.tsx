import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, InformationCircleIcon } from '@hugeicons/core-free-icons'
import { Button, Field, Modal, PasswordInput, TextInput } from './ui'

export type LoginCredentials = {
  email: string
  password: string
}

export type LoginProps = {
  onClose: () => void
  onSubmit?: (credentials: LoginCredentials) => void | Promise<void>
  onRegister?: () => void
  notice?: string
}

type LoginForm = LoginCredentials

const Login = ({ onClose, onSubmit, onRegister, notice }: LoginProps) => {
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  })

  const submit = handleSubmit(async (values) => {
    setServerError('')
    try {
      await onSubmit?.(values)
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : 'No pudimos iniciar sesión.',
      )
    }
  })

  return (
    <Modal
      open
      onClose={onClose}
      title="Qué bueno verte"
      description="Ingresá para ver tus entradas y administrar tus eventos."
    >
      {notice ? (
        <p
          role="status"
          className="mb-5 flex items-start gap-2 rounded-xl border border-mint/30 bg-mint/10 px-3.5 py-3 text-sm text-mint"
        >
          <HugeiconsIcon icon={InformationCircleIcon} size={17} strokeWidth={1.8} className="mt-0.5 shrink-0" />
          {notice}
        </p>
      ) : null}

      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Email" htmlFor="login-email" error={errors.email?.message}>
          <TextInput
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="tu@email.com"
            invalid={Boolean(errors.email)}
            {...register('email', {
              required: 'Ingresá tu email.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'El email no parece válido.',
              },
            })}
          />
        </Field>

        <Field label="Contraseña" htmlFor="login-password" error={errors.password?.message}>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder="Tu contraseña"
            invalid={Boolean(errors.password)}
            {...register('password', {
              required: 'Ingresá tu contraseña.',
            })}
          />
        </Field>

        {serverError ? (
          <p
            role="alert"
            className="rounded-xl border border-danger/35 bg-danger/10 px-3.5 py-3 text-sm text-danger"
          >
            {serverError}
          </p>
        ) : null}

        <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
          {isSubmitting ? 'Ingresando…' : 'Ingresar'}
          {!isSubmitting ? <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.8} /> : null}
        </Button>
      </form>

      <div className="mt-5 border-t border-line pt-5 text-center text-sm text-muted">
        ¿Primera vez por acá?{' '}
        <button
          type="button"
          onClick={() => onRegister?.()}
          className="cursor-pointer font-semibold text-aqua-accent underline-offset-4 hover:underline"
        >
          Creá tu cuenta
        </button>
      </div>
    </Modal>
  )
}

export default Login
