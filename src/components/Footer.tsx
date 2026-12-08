import { Link } from "react-router"
import type { ViewerRole } from "./Navbar"

type FooterLink = {
  label: string
  to: string
}

type FooterProps = {
  role?: ViewerRole
}

const EXPLORE_LINKS: FooterLink[] = [{ label: "Inicio", to: "/" }]

/*
 * Enlaces de cuenta por rol. Se completan cuando existan las rutas reales
 * de sesión en AppRouter; hasta entonces no se muestra la columna de Cuenta.
 */
const ACCOUNT_LINKS: Record<ViewerRole, FooterLink[]> = {
  visitor: [],
  client: [],
  organizer: [],
}

const footerLinkClass =
  "rounded-sm text-sm text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"

const Footer = ({ role = "visitor" }: FooterProps) => {
  const year = new Date().getFullYear()
  const accountLinks = ACCOUNT_LINKS[role]

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400 ring-1 ring-emerald-400/30">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  <rect x="3" y="4.5" width="18" height="16" rx="3" />
                  <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
                  <path d="m9.5 14 1.8 1.8 3.2-3.6" />
                </svg>
              </span>
              <span className="text-base font-semibold tracking-tight text-white">
                EventHub <span className="text-emerald-400">AI</span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              La plataforma para descubrir eventos, conectar con tu comunidad y
              organizar experiencias memorables.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 sm:gap-16">
            <nav aria-label="Explorar">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Explorar
              </h2>
              <ul className="mt-4 space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {accountLinks.length > 0 && (
              <nav aria-label="Cuenta">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                  Cuenta
                </h2>
                <ul className="mt-4 space-y-3">
                  {accountLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs text-slate-500">
            © {year} EventHub AI. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
