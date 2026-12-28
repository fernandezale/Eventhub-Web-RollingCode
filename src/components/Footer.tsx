import { Link } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Facebook01Icon,
  InstagramIcon,
  Linkedin01Icon,
  NewTwitterIcon,
  TiktokIcon,
  YoutubeIcon,
} from '@hugeicons/core-free-icons'
import logo from '../assets/TICKETO-LOGO.png'
import type { ViewerRole } from './Navbar'

type FooterProps = {
  role?: ViewerRole
}

const Social = ({ label, icon }: { label: string; icon: typeof InstagramIcon }) => (
  <a
    href="#"
    onClick={(event) => event.preventDefault()}
    aria-label={label}
    title={`${label} — próximamente`}
    className="grid size-10 place-items-center rounded-full border border-line/80 text-muted transition-colors hover:border-gold/50 hover:text-gold"
  >
    <HugeiconsIcon icon={icon} size={17} strokeWidth={1.8} />
  </a>
)

const Footer = ({ role = 'visitor' }: FooterProps) => {
  const year = new Date().getFullYear()
  const canManage = role === 'organizador' || role === 'superAdmin'

  return (
    <footer className="border-t border-line/70 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src={logo} alt="" className="size-9 object-contain" />
              <span className="font-display text-lg font-extrabold tracking-tight">
                TICKETO
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Entradas para lo que pasa cerca tuyo. Recitales, festivales,
              teatro y ferias en un solo lugar, con tu QR listo en el celular.
            </p>
          </div>

          <nav aria-label="Explorar">
            <h2 className="text-xs font-semibold tracking-widest text-cream uppercase">
              Explorar
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li><Link to="/" className="transition-colors hover:text-gold">Inicio</Link></li>
              <li><a href="/#eventos" className="transition-colors hover:text-gold">Próximos eventos</a></li>
              <li><a href="/#como-funciona" className="transition-colors hover:text-gold">Cómo funciona</a></li>
              {canManage ? (
                <li><Link to="/admin" className="transition-colors hover:text-gold">Administrar eventos</Link></li>
              ) : null}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-cream uppercase">
              Seguinos
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <Social label="Instagram" icon={InstagramIcon} />
              <Social label="Facebook" icon={Facebook01Icon} />
              <Social label="TikTok" icon={TiktokIcon} />
              <Social label="YouTube" icon={YoutubeIcon} />
              <Social label="LinkedIn" icon={Linkedin01Icon} />
              <Social label="X" icon={NewTwitterIcon} />
            </div>
            <p className="mt-3 text-xs text-muted/70">Redes oficiales — próximamente.</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line/70 pt-6 text-xs text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} TICKETO. Todos los derechos reservados.</p>
          <p className="font-serif text-sm text-gold/80 italic">Tu próxima experiencia empieza acá.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
