import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon, UserEdit01Icon } from '@hugeicons/core-free-icons'
import { useAuth } from '../context/auth'
import { Button, Field, Modal, TextInput } from './ui'

type ProfileFormValues = {
  username: string
}

type ProfileModalProps = {
  onClose: () => void
}

const ProfileModal = ({ onClose }: ProfileModalProps) => {
  const { user, updateProfile } = useAuth()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    defaultValues: { username: user?.username ?? '' },
    mode: 'onTouched',
  })

  const onSubmit = async ({ username }: ProfileFormValues) => {
    setFormError('')
    try {
      await updateProfile(username)
      onClose()
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'No pudimos actualizar tu perfil.',
      )
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="Editar perfil"
      description="Actualizá el nombre que se muestra en tu cuenta."
      className="w-[min(30rem,92vw)]"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-ink/60 p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-aqua-accent/30 bg-aqua-accent/10 font-display text-lg font-bold text-aqua-accent">
            {(user?.username || user?.email || 'T').slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase">
              <HugeiconsIcon icon={UserEdit01Icon} size={14} strokeWidth={1.8} />
              Cuenta actual
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-fg">
              {user?.username || 'Sin nombre de usuario'}
            </p>
          </div>
        </div>

        <Field
          label="Nombre de usuario"
          htmlFor="profile-username"
          error={errors.username?.message}
          hint={<span className="text-[10px] text-muted">Máximo 30 caracteres</span>}
        >
          <TextInput
            id="profile-username"
            autoComplete="username"
            maxLength={30}
            invalid={Boolean(errors.username)}
            {...register('username', {
              required: 'El nombre de usuario es obligatorio.',
              validate: (value) =>
                value.trim().length > 0 ||
                'El nombre de usuario no puede quedar vacío.',
            })}
          />
        </Field>

        <Field label="Email" htmlFor="profile-email">
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
              <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.8} />
            </span>
            <TextInput
              id="profile-email"
              value={user?.email ?? ''}
              readOnly
              disabled
              className="pl-10 opacity-70"
            />
          </div>
        </Field>

        {formError ? (
          <p
            role="alert"
            className="rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            {formError}
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : 'Guardar cambios'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ProfileModal
