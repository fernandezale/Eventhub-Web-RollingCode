import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  ArrowUp01Icon,
  Calendar03Icon,
  Cancel01Icon,
  Location01Icon,
} from '@hugeicons/core-free-icons'
import {
  sendConciergeMessage,
  type ConciergeEvent,
} from '../services/concierge.service'
import {
  formatEventDay,
  formatEventTime,
  formatPrice,
} from '../utils/eventFormatters'
import { IconButton } from './ui'

type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  text: string
  events?: ConciergeEvent[]
}

const GREETING: ChatMessage = {
  id: 'greeting',
  role: 'assistant',
  text: 'Hola. Soy el concierge cultural de TICKETO. Contame qué plan buscás y te recomiendo eventos disponibles.',
}

const SUGGESTIONS = [
  '¿Qué hay este fin de semana?',
  'Quiero algo gratis',
  'Recomendame música en vivo',
  'Un plan para ir en pareja',
]

const MAX_MESSAGE_LENGTH = 500

const GeminiGem = ({ className }: { className?: string }) => {
  const gradientId = `gem-${useId().replace(/:/g, '')}`

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient
          id={gradientId}
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7400b8" />
          <stop offset="35%" stopColor="#5e60ce" />
          <stop offset="68%" stopColor="#4ea8de" />
          <stop offset="100%" stopColor="#72efdd" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.75C12.7 7.25 16.75 11.3 22.25 12C16.75 12.7 12.7 16.75 12 22.25C11.3 16.75 7.25 12.7 1.75 12C7.25 11.3 11.3 7.25 12 1.75Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  )
}

const TypingIndicator = () => (
  <div
    role="status"
    aria-label="El concierge está pensando"
    className="flex justify-start"
  >
    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-elevated px-4 py-3">
      <span className="sr-only">El concierge está pensando</span>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          aria-hidden="true"
          className="size-1.5 animate-bounce rounded-full bg-muted"
          style={{ animationDelay: `${index * 0.15}s` }}
        />
      ))}
    </div>
  </div>
)

const RecommendedEventCard = ({
  event,
  onOpen,
}: {
  event: ConciergeEvent
  onOpen: (eventId: string) => void
}) => (
  <button
    type="button"
    onClick={() => onOpen(event._id)}
    className="group w-full cursor-pointer rounded-2xl border border-line bg-surface p-3 text-left transition-colors hover:border-aqua-accent/60"
  >
    <p className="line-clamp-2 text-sm leading-snug font-semibold text-fg transition-colors group-hover:text-aqua-accent">
      {event.title}
    </p>
    <div className="mt-2 space-y-1 text-xs text-muted">
      <p className="flex items-center gap-2">
        <HugeiconsIcon
          icon={Calendar03Icon}
          size={14}
          strokeWidth={1.8}
          className="shrink-0 text-cyan-accent"
        />
        <span>
          {formatEventDay(event.date)} · {formatEventTime(event.date)} hs
        </span>
      </p>
      <p className="flex items-center gap-2">
        <HugeiconsIcon
          icon={Location01Icon}
          size={14}
          strokeWidth={1.8}
          className="shrink-0 text-cyan-accent"
        />
        <span className="line-clamp-1">{event.location}</span>
      </p>
    </div>
    <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-2.5">
      <span className="text-sm font-bold text-fg">
        {event.price === 0 ? 'Gratis' : formatPrice(event.price)}
      </span>
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted transition-colors group-hover:text-aqua-accent">
        Ver evento
        <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={1.8} />
      </span>
    </div>
  </button>
)

const ConciergeChat = () => {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messageIdRef = useRef(0)
  const controllerRef = useRef<AbortController | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      launcherRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, loading, open])

  useEffect(
    () => () => {
      controllerRef.current?.abort()
    },
    [],
  )

  const createMessageId = () => {
    messageIdRef.current += 1
    return `message-${messageIdRef.current}`
  }

  const sendMessage = async (raw: string) => {
    const text = raw.trim()
    if (!text || loading) return
    if (text.length > MAX_MESSAGE_LENGTH) return

    setInput('')
    setLoading(true)
    setMessages((previous) => [
      ...previous,
      { id: createMessageId(), role: 'user', text },
    ])

    const controller = new AbortController()
    controllerRef.current = controller

    try {
      const data = await sendConciergeMessage(text, controller.signal)
      setMessages((previous) => [
        ...previous,
        {
          id: createMessageId(),
          role: 'assistant',
          text: data.message,
          events: data.events,
        },
      ])
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      const fallback =
        'No pudimos conectar con el concierge. Probá de nuevo en unos minutos.'
      setMessages((previous) => [
        ...previous,
        {
          id: createMessageId(),
          role: 'assistant',
          text: error instanceof Error && error.message ? error.message : fallback,
        },
      ])
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null
        setLoading(false)
      }
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage(input)
  }

  const closeChat = () => {
    setOpen(false)
    launcherRef.current?.focus()
  }

  const openEvent = (eventId: string) => {
    setOpen(false)
    navigate(`/eventos/${eventId}`)
  }

  const showSuggestions = messages.length === 1 && !loading

  // dejamos margen inferior para no tapar el badge de Netlify.
  return (
    <div className="fixed right-4 bottom-24 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-28">
      {open ? (
        <section
          id="concierge-chat-panel"
          aria-label="Concierge cultural"
          className="flex max-h-[min(30rem,calc(100dvh-15rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card sm:max-h-[min(32rem,calc(100dvh-17rem))]"
        >
          <header className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-line bg-ink/70">
              <GeminiGem className="size-6 drop-shadow-[0_0_10px_rgba(94,96,206,0.55)]" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-base font-bold tracking-tight text-fg">
                Concierge cultural
              </h2>
              <p className="text-xs text-muted">Asistente de eventos de TICKETO</p>
            </div>
            <IconButton
              label="Cerrar concierge cultural"
              onClick={closeChat}
              className="shrink-0 border-transparent bg-transparent"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.8} />
            </IconButton>
          </header>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-label="Conversación con el concierge"
            className="no-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === 'user'
                    ? 'flex justify-end'
                    : 'flex flex-col items-start gap-2'
                }
              >
                <div
                  className={
                    message.role === 'user'
                      ? 'max-w-[85%] rounded-2xl rounded-br-md bg-violet-deep px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line text-fg'
                      : 'max-w-[90%] rounded-2xl rounded-bl-md border border-line bg-elevated px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line text-fg'
                  }
                >
                  {message.text}
                </div>

                {message.events && message.events.length > 0 ? (
                  <div className="w-full space-y-2">
                    {message.events.map((event) => (
                      <RecommendedEventCard
                        key={event._id}
                        event={event}
                        onOpen={openEvent}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {showSuggestions ? (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">
                  Sugerencias
                </p>
                <div className="flex flex-col gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="w-full cursor-pointer rounded-xl border border-line bg-ink/60 px-3 py-2 text-left text-xs font-medium text-muted transition-colors hover:border-aqua-accent/60 hover:text-fg"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {loading ? <TypingIndicator /> : null}
          </div>

          <form onSubmit={handleSubmit} className="shrink-0 border-t border-line p-3">
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-ink/70 p-1.5 transition-colors focus-within:border-cyan-accent">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={MAX_MESSAGE_LENGTH}
                disabled={loading}
                aria-label="Mensaje para el concierge cultural"
                placeholder="Escribí tu consulta..."
                className="min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-fg placeholder:text-muted/60 focus:outline-none disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Enviar mensaje"
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-violet-deep text-fg transition-colors hover:bg-violet-mid disabled:cursor-not-allowed disabled:opacity-45"
              >
                <HugeiconsIcon icon={ArrowUp01Icon} size={17} strokeWidth={2} />
              </button>
            </div>
            {input.length > MAX_MESSAGE_LENGTH - 50 ? (
              <p className="mt-1.5 px-1 text-right text-[10px] text-muted">
                {input.length}/{MAX_MESSAGE_LENGTH}
              </p>
            ) : null}
          </form>
        </section>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Cerrar concierge cultural' : 'Abrir concierge cultural'}
        aria-expanded={open}
        aria-controls="concierge-chat-panel"
        className="grid size-14 cursor-pointer place-items-center rounded-full border border-line bg-surface text-fg shadow-card transition-all hover:-translate-y-0.5 hover:border-aqua-accent/60"
      >
        {open ? (
          <HugeiconsIcon icon={Cancel01Icon} size={21} strokeWidth={1.8} />
        ) : (
          <GeminiGem className="size-8 drop-shadow-[0_0_12px_rgba(94,96,206,0.55)]" />
        )}
      </button>
    </div>
  )
}

export default ConciergeChat
