import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Calendar03Icon,
  Cancel01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import type { Purchase } from '../services/purchases.service'
import { formatEventDate } from '../utils/eventFormatters'
import BlurText from './reactbits/BlurText'
import FluxLines from './reactbits/FluxLines'
import TearTicket from './reactbits/TearTicket'
import TicketQr from './TicketQr'
import { Button, IconButton } from './ui'

const PaymentApprovedModal = ({
  purchase,
  onClose,
}: {
  purchase: Purchase
  onClose: () => void
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const reduceMotion = useReducedMotion() ?? false
  const [showTitle, setShowTitle] = useState(reduceMotion)
  const [torn, setTorn] = useState(reduceMotion)
  const [showQr, setShowQr] = useState(reduceMotion)

  const event = purchase.event
  const eventId = event?._id
  const title = event?.title ?? 'Evento no disponible'
  const quantityLabel =
    purchase.quantity === 1
      ? '1 entrada'
      : `${purchase.quantity} entradas`

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  useEffect(() => {
    if (reduceMotion) return undefined

    const titleTimer = window.setTimeout(() => setShowTitle(true), 850)
    const tearTimer = window.setTimeout(() => setTorn(true), 1500)
    const qrTimer = window.setTimeout(() => setShowQr(true), 1800)

    return () => {
      window.clearTimeout(titleTimer)
      window.clearTimeout(tearTimer)
      window.clearTimeout(qrTimer)
    }
  }, [reduceMotion])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Pago aprobado"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-fg backdrop:bg-transparent"
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-y-auto px-5 py-8">
        <motion.div
          className="absolute inset-0 bg-ink"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        />
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <FluxLines
            colors={[
              '#7400b8',
              '#5e60ce',
              '#4ea8de',
              '#56cfe1',
              '#72efdd',
            ]}
            speed={0.35}
            scale={1.4}
            turbulence={0.8}
            opacity={0.35}
            glow={1.5}
            shimmer={1}
            intro={!reduceMotion}
            mouseInteraction={false}
            clickSwirl={false}
            paused={reduceMotion}
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.55)_55%,#0a0a0a_100%)]" />
        </motion.div>

        <div className="absolute top-4 right-4 z-30 sm:top-6 sm:right-6">
          <IconButton
            label="Cerrar"
            onClick={onClose}
            className="border-white/15 bg-ink/70 text-fg backdrop-blur-sm"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.8} />
          </IconButton>
        </div>

        <div className="relative z-10 flex w-full max-w-[460px] flex-col items-center">
          <div className="flex min-h-14 items-center justify-center">
            {showTitle ? (
              <BlurText
                text="¡Pago aprobado!"
                trigger="load"
                animateBy="words"
                direction="top"
                delay={80}
                blur={8}
                className="justify-center text-center font-display text-3xl font-extrabold tracking-[-0.03em] text-fg sm:text-4xl"
              />
            ) : null}
          </div>

          <motion.div
            className="pointer-events-none relative mt-4 w-full max-w-[460px]"
            initial={
              reduceMotion
                ? false
                : { y: 110, opacity: 0, rotate: -6, scale: 0.94 }
            }
            animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 0.25,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <TearTicket
              width={460}
              height={420}
              stubSize={126}
              radius={24}
              rotate={0}
              border
              borderColor="rgba(255,255,255,0.18)"
              background="#111111"
              color="#f5f5f5"
              stubBackground="linear-gradient(160deg, #7400b8 0%, #5e60ce 52%, #4ea8de 100%)"
              torn={torn}
              tilt={false}
              ariaLabel="Talón de la entrada"
              stub={
                <div className="flex h-full flex-col items-center justify-center gap-1.5 px-2 text-center text-fg">
                  <span className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/10">
                    <HugeiconsIcon
                      icon={Ticket01Icon}
                      size={20}
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-fg/80 uppercase">
                    Admit one
                  </span>
                  <span className="text-base font-extrabold tracking-tight">
                    TICKETO
                  </span>
                </div>
              }
            >
              <div className="flex h-full flex-col p-6 pb-52">
                <p className="text-[10px] font-bold tracking-[0.18em] text-aqua-accent uppercase">
                  Entrada confirmada
                </p>
                <h2 className="mt-2 line-clamp-2 text-2xl leading-tight font-extrabold tracking-[-0.025em] text-fg">
                  {title}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="rounded-full border border-cyan-accent/35 bg-cyan-accent/10 px-2.5 py-1 font-semibold text-cyan-accent">
                    {quantityLabel}
                  </span>
                  {event?.date ? (
                    <span className="inline-flex items-center gap-1.5">
                      <HugeiconsIcon
                        icon={Calendar03Icon}
                        size={14}
                        strokeWidth={1.8}
                        className="text-cyan-accent"
                      />
                      {formatEventDate(event.date)}
                    </span>
                  ) : null}
                </div>
              </div>
            </TearTicket>

            {showQr && eventId ? (
              <motion.div
                className="absolute inset-x-0 bottom-[4%] z-20 flex justify-center"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 14, scale: 0.86 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-[0_0_44px_-8px_rgba(86,207,225,0.65)]">
                  <TicketQr eventId={eventId} size={136} />
                  {!reduceMotion ? (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-accent/40 to-transparent mix-blend-multiply"
                      initial={{ x: '-180%' }}
                      animate={{ x: '340%' }}
                      transition={{
                        delay: 0.1,
                        duration: 0.8,
                        ease: 'easeInOut',
                      }}
                    />
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </motion.div>

          {showQr ? (
            <Button type="button" size="sm" className="mt-5" onClick={onClose}>
              Cerrar
            </Button>
          ) : null}
        </div>
      </div>
    </dialog>
  )
}

export default PaymentApprovedModal
