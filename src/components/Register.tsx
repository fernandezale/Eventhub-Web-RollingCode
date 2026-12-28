import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import { Button, Field, Modal, PasswordInput, TextInput, cn } from './ui'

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

type RegisterForm = {
  name: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

const PASSWORD_RULES = [
  { label: 'Entre 8 y 30 caracteres', test: (value: string) => value.length >= 8 && value.length <= 30 },
  { label: 'Al menos una letra', test: (value: string) => /[A-Za-z]/.test(value) },
  { label: 'Al menos un número', test: (value: string) => /\d/.test(value) },
]

const Register = ({ onClose, onSubmit, onLogin }: RegisterProps) => {
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  })

  const password = useWatch({ control, name: 'password' }) ?? ''

  const submit = handleSubmit(async (values) => {
    setServerError('')
    try {
      await onSubmit?.({
        name: values.name,
        email: values.email,
        password: values.password,
      })
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : 'No pudimos crear tu cuenta.',
      )
    }
  })

  return (
    <Modal
      open
      onClose={onClose}
      title="Creá tu cuenta"
      description="Un minuto y ya tenés tus entradas a mano."
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field
          label="Nombre de usuario"
          htmlFor="register-name"
          error={errors.name?.message}
          hint={<span className="text-[10px] font-normal normal-case text-muted/70">máx. 30</span>}
        >
          <TextInput
            id="register-name"
            autoComplete="username"
            placeholder="Cómo querés que te llamemos"
            maxLength={30}
            invalid={Boolean(errors.name)}
            {...register('name', {
              required: 'Elegí un nombre de usuario.',
              validate: (value) =>
                value.trim().length > 0 || 'El nombre no puede quedar vacío.',
              maxLength: { value: 30, message: 'Usá 30 caracteres como máximo.' },
            })}
          />
        </Field>

        <Field label="Email" htmlFor="register-email" error={errors.email?.message}>
          <TextInput
            id="register-email"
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

        <Field label="Contraseña" htmlFor="register-password" error={errors.password?.message}>
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            placeholder="Creá una contraseña segura"
            invalid={Boolean(errors.password)}
            {...register('password', {
              required: 'Creá una contraseña.',
              validate: (value) => {
                if (value.length < 8 || value.length > 30) {
                  return 'La contraseña debe tener entre 8 y 30 caracteres.'
                }
                if (!/^(?=.*[A-Za-z])(?=.*\d).*$/.test(value)) {
                  return 'La contraseña debe tener al menos una letra y un número.'
                }
                return true
              },
            })}
          />
        </Field>

        {password.length > 0 ? (
          <ul className="-mt-1 grid gap-1.5 rounded-xl border border-line bg-ink/50 p-3 sm:grid-cols-3">
            {PASSWORD_RULES.map((rule) => {
              const ok = rule.test(password)
              return (
                <li
                  key={rule.label}
                  className={cn(
                    'flex items-center gap-1.5 text-[11px] leading-tight transition-colors',
                    ok ? 'text-mint' : 'text-muted',
                  )}
                >
                  <span
                    className={cn(
                      'size-1.5 shrink-0 rounded-full',
                      ok ? 'bg-mint' : 'bg-muted/40',
                    )}
                  />
                  {rule.label}
                </li>
              )
            })}
          </ul>
        ) : null}

        <Field
          label="Confirmar contraseña"
          htmlFor="register-confirm"
          error={errors.confirmPassword?.message}
        >
          <PasswordInput
            id="register-confirm"
            autoComplete="new-password"
            placeholder="Repetí tu contraseña"
            invalid={Boolean(errors.confirmPassword)}
            {...register('confirmPassword', {
              required: 'Repetí la contraseña para confirmarla.',
              deps: ['password'],
              validate: (value) =>
                value === getValues('password') || 'Las contraseñas no coinciden.',
            })}
          />
        </Field>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[var(--color-cyan-accent)]"
              {...register('acceptTerms', {
                required: 'Tenés que aceptar los términos para crear tu cuenta.',
              })}
            />
            <span>
              Acepto los <span className="text-fg underline underline-offset-2">términos y condiciones</span>{' '}
              y la <span className="text-fg underline underline-offset-2">política de privacidad</span> de Ticketo.
            </span>
          </label>
          {errors.acceptTerms?.message ? (
            <p role="alert" className="mt-1.5 text-xs text-danger">
              {errors.acceptTerms.message}
            </p>
          ) : null}
        </div>

        {serverError ? (
          <p
            role="alert"
            className="rounded-xl border border-danger/35 bg-danger/10 px-3.5 py-3 text-sm text-danger"
          >
            {serverError}
          </p>
        ) : null}

        <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
          {isSubmitting ? (
            'Creando cuenta…'
          ) : (
            <>
              Crear cuenta
              <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.8} />
            </>
          )}
        </Button>
      </form>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-5 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={15} strokeWidth={1.8} className="text-mint-accent" />
          Te mandamos un código al mail
        </span>
        <button
          type="button"
          onClick={() => onLogin?.()}
          className="cursor-pointer font-semibold text-aqua-accent underline-offset-4 hover:underline"
        >
          Ya tengo cuenta
        </button>
      </div>
    </Modal>
  )
}

export default Register
