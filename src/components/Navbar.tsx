import { useState } from "react"
import { Link, NavLink } from "react-router"
import type { NavLinkRenderProps } from "react-router"

export type ViewerRole = "visitor" | "cliente" | "organizador" | "superAdmin"

type NavItem = {
  label: string
  to: string
  end?: boolean
}

type RoleAction = {
  label: string
  to: string
}

type NavbarProps = {
  role?: ViewerRole
  onLoginClick?: () => void
  onLogoutClick?: () => void
}

const PUBLIC_ITEMS: NavItem[] = [{ label: "Inicio", to: "/", end: true }]

/*
 * Enlaces que dependen del rol. Se completan cuando AppRouter registre
 * las rutas correspondientes; hasta entonces no se renderiza ningún enlace
 * para evitar navegar a rutas inexistentes.
 */
const ROLE_ITEMS: Record<ViewerRole, NavItem[]> = {
  visitor: [],
  cliente: [],
  organizador: [],
  superAdmin: [],
}

/*
 * CTA principal por rol. Mientras no exista una ruta real para cada rol,
 * se mantiene en null para no inventar flujos de autenticación.
 */
const ROLE_ACTIONS: Record<ViewerRole, RoleAction | null> = {
  visitor: null,
  cliente: null,
  organizador: { label: "Administrar eventos", to: "/admin" },
  superAdmin: { label: "Administrar eventos", to: "/admin" },
}

const desktopLinkClass = ({ isActive }: NavLinkRenderProps) =>
  [
    "inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc]",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]",
    isActive
      ? "bg-[#92174c]/25 text-white"
      : "text-[#b6ccde] hover:bg-[#92174c]/15 hover:text-white",
  ].join(" ")

const mobileLinkClass = ({ isActive }: NavLinkRenderProps) =>
  [
    "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc]",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]",
    isActive
      ? "bg-[#92174c]/25 text-white"
      : "text-[#b6ccde] hover:bg-[#92174c]/15 hover:text-white",
  ].join(" ")

const Navbar = ({
  role = "visitor",
  onLoginClick,
  onLogoutClick,
}: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navItems = [...PUBLIC_ITEMS, ...ROLE_ITEMS[role]]
  const roleAction = ROLE_ACTIONS[role]
  const canLogin = role === "visitor"

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-[#49425b]/60 bg-[#190a26]/95 backdrop-blur-md"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isMenuOpen) {
            setIsMenuOpen(false)
          }
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#92174c]/20 text-[#f0abfc] ring-1 ring-[#92174c]/50">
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
              EventHub <span className="text-[#f0abfc]">AI</span>
            </span>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <nav aria-label="Navegación principal">
              <ul className="flex items-center gap-1">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={desktopLinkClass}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {roleAction && (
              <Link
                to={roleAction.to}
                className="inline-flex h-9 items-center rounded-lg bg-[#92174c] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#b01d5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abfc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
              >
                {roleAction.label}
              </Link>
            )}

            {canLogin ? (
              <button
                type="button"
                onClick={onLoginClick}
                className="inline-flex h-9 items-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white"
              >
                Ingresar
              </button>
            ) : onLogoutClick ? (
              <button
                type="button"
                onClick={onLogoutClick}
                className="inline-flex h-9 items-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white"
              >
                Cerrar sesión
              </button>
            ) : null}
          </div>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-[#49425b]/60 text-[#b6ccde] transition-colors hover:bg-[#92174c]/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26] md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="navegacion-movil"
            aria-label={
              isMenuOpen
                ? "Cerrar menú de navegación"
                : "Abrir menú de navegación"
            }
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        <div
          id="navegacion-movil"
          hidden={!isMenuOpen}
          className="border-t border-[#49425b]/60 md:hidden"
        >
          <nav
            aria-label="Navegación móvil"
            className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={mobileLinkClass}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}

              {roleAction && (
                <li className="pt-2">
                  <Link
                    to={roleAction.to}
                    className="flex min-h-11 items-center justify-center rounded-lg bg-[#92174c] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#b01d5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abfc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {roleAction.label}
                  </Link>
                </li>
              )}

              {canLogin ? (
                <li className="mt-1 border-t border-[#49425b]/60 pt-3">
                  <button
                    type="button"
                    onClick={onLoginClick}
                    className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white"
                  >
                    Ingresar
                  </button>
                </li>
              ) : onLogoutClick ? (
                <li className="mt-1 border-t border-[#49425b]/60 pt-3">
                  <button
                    type="button"
                    onClick={onLogoutClick}
                    className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white"
                  >
                    Cerrar sesión
                  </button>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Navbar
