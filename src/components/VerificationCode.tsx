import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, Mail01Icon } from '@hugeicons/core-free-icons'
import { Button, Field, Modal, TextInput } from './ui'
import CodeSlots, { type CodeSlotsStatus } from './reactbits/CodeSlots'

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

type VerificationForm = {
  email: string
}

const VerificationCode = ({
  onClose,
  onSubmit,
  onLogin,
  defaultEmail,
}: VerificationProps) => {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<CodeSlotsStatus>('idle')
  const [serverError, setServerError] = useState('')
  const [fieldError, setFieldError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerificationForm>({
    defaultValues: { email: defaultEmail ?? '' },
  })

  const submit = handleSubmit(async (values) => {
    setServerError('')
    setFieldError('')
    if (!/^\d{6}$/.test(code)) {
      setFieldError('Ingresá los 6 dígitos del código.')
      setStatus('error')
      return
    }
    try {
      await onSubmit?.({ email: values.email, code })
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setServerError(
        error instanceof Error ? error.message : 'No pudimos verificar el código.',
      )
    }
  })

  return (
    <Modal
      open
      onClose={onClose}
      title="Revisá tu mail"
      description="Te mandamos un código de 6 dígitos para confirmar tu cuenta."
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">
            Código de verificación
          </p>
          <CodeSlots
            value={code}
            onChange={(value) => {
              setCode(value)
              setFieldError('')
              if (status !== 'idle') setStatus('idle')
            }}
            onComplete={(value) => setCode(value)}
            status={status}
            autoFocus
            slotSize={42}
            gap={6}
            accentColor="#48bfe3"
            slotColor="#181818"
            digitColor="#f5f5f5"
            inkColor="#f5f5f5"
            dangerColor="#ff7a88"
            ariaLabel="Código de verificación de 6 dígitos"
          />
          {fieldError ? (
            <p role="alert" className="text-xs text-danger">
              {fieldError}
            </p>
          ) : null}
        </div>

        <Field label="Email" htmlFor="verification-email" error={errors.email?.message}>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
              <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.8} />
            </span>
            <TextInput
              id="verification-email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              className="pl-10"
              invalid={Boolean(errors.email)}
              {...register('email', {
                required: 'Ingresá el email con el que te registraste.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'El email no parece válido.',
                },
              })}
            />
          </div>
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
          {isSubmitting ? 'Verificando…' : 'Verificar cuenta'}
          {!isSubmitting ? <HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.8} /> : null}
        </Button>
      </form>

      <div className="mt-5 border-t border-line pt-5 text-center text-sm text-muted">
        ¿Ya verificaste tu mail?{' '}
        <button
          type="button"
          onClick={() => onLogin?.()}
          className="cursor-pointer font-semibold text-aqua-accent underline-offset-4 hover:underline"
        >
          Iniciá sesión
        </button>
      </div>
    </Modal>
  )
}

export default VerificationCode
