import { QRCodeSVG } from 'qrcode.react'
import { cn } from './ui'

type TicketQrProps = {
  eventId: string
  size?: number
  className?: string
}

const TicketQr = ({ eventId, size = 152, className }: TicketQrProps) => (
  <div
    className={cn(
      'inline-flex shrink-0 items-center justify-center rounded-2xl bg-white p-2.5',
      className,
    )}
  >
    <QRCodeSVG
      value={`TICKETO-EVENTO-${eventId}`}
      size={size}
      level="M"
      marginSize={0}
      bgColor="#ffffff"
      fgColor="#0a0a0a"
      title="Código QR de la entrada"
    />
  </div>
)

export default TicketQr
