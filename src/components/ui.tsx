import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, ViewIcon, ViewOffIcon } from '@hugeicons/core-free-icons'

export const cn = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ')

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-berry text-cream shadow-glow hover:bg-berry-dark active:translate-y-px',
  secondary:
    'border border-line bg-elevated text-cream hover:border-gold/60 hover:text-gold',
  ghost: 'text-muted hover:bg-elevated hover:text-cream',
  danger:
    'border border-danger/35 bg-danger/10 text-danger hover:bg-danger/20',
}

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm',
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) => (
  <button
    className={cn(
      'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-55',
      BUTTON_VARIANTS[variant],
      BUTTON_SIZES[size],
      className,
    )}
    {...props}
  >
    {children}
  </button>
)

export const IconButton = ({
  label,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={cn(
      'inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-line/80 bg-elevated/70 text-muted transition-colors hover:border-gold/50 hover:text-cream',
      className,
    )}
    {...props}
  >
    {children}
  </button>
)

export const Badge = ({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: 'neutral' | 'berry' | 'mint' | 'gold' | 'danger'
  className?: string
}) => {
  const tones = {
    neutral: 'border-line bg-elevated text-muted',
    berry: 'border-berry/40 bg-berry/12 text-berry',
    mint: 'border-mint/35 bg-mint/10 text-mint',
    gold: 'border-gold/35 bg-gold/10 text-gold',
    danger: 'border-danger/35 bg-danger/10 text-danger',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export const fieldClass =
  'w-full rounded-xl border border-line bg-ink/70 px-3.5 py-3 text-sm text-cream placeholder:text-muted/55 transition-colors hover:border-line focus:border-gold/70 focus:outline-none aria-[invalid=true]:border-danger/70'

export const Field = ({
  label,
  htmlFor,
  error,
  hint,
  children,
  className,
}: {
  label: string
  htmlFor: string
  error?: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}) => (
  <div className={cn('space-y-1.5', className)}>
    <label
      htmlFor={htmlFor}
      className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wide text-muted uppercase"
    >
      <span>{label}</span>
      {hint}
    </label>
    {children}
    {error ? (
      <p id={`${htmlFor}-error`} role="alert" className="text-xs text-danger">
        {error}
      </p>
    ) : null}
  </div>
)

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, invalid, ...props }, ref) => (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(fieldClass, className)}
      {...props}
    />
  ),
)
TextInput.displayName = 'TextInput'

type PasswordInputProps = Omit<TextInputProps, 'type'> & {
  invalid?: boolean
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, invalid, ...props }, ref) => {
    const [visible, setVisible] = useState(false)
    return (
      <div className="relative">
        <input
          ref={ref}
          type={visible ? 'text' : 'password'}
          aria-invalid={invalid || undefined}
          className={cn(fieldClass, 'pr-12', className)}
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
          className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-cream"
        >
          <HugeiconsIcon
            icon={visible ? ViewOffIcon : ViewIcon}
            size={17}
            strokeWidth={1.8}
          />
        </button>
      </div>
    )
  },
)
PasswordInput.displayName = 'PasswordInput'

export const Modal = ({
  open,
  onClose,
  title,
  description,
  children,
  className,
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  className?: string
}) => {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className={cn(
        'm-auto max-h-[92dvh] w-[min(28rem,92vw)] overflow-y-auto rounded-3xl border border-line bg-surface p-0 text-cream shadow-card backdrop:bg-ink/80 backdrop:backdrop-blur-md',
        className,
      )}
    >
      <div className="relative p-6 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4 pr-2">
          <div>
            <span className="font-serif text-sm text-gold italic">TICKETO</span>
            <h2 id={titleId} className="mt-0.5 font-display text-2xl font-bold tracking-tight">
              {title}
            </h2>
            {description ? (
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
          <IconButton
            label="Cerrar"
            onClick={onClose}
            className="shrink-0 border-transparent bg-transparent"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={2} />
          </IconButton>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}: {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
}) => (
  <div
    className={cn(
      'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
      align === 'center' && 'items-center text-center sm:flex-col sm:items-center',
    )}
  >
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
      {eyebrow ? (
        <span className="font-serif text-base text-gold italic">{eyebrow}</span>
      ) : null}
      <h2 className="mt-1 font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
    {action}
  </div>
)
