import { useState } from "react"
import { Link, NavLink } from "react-router"
import type { NavLinkRenderProps } from "react-router"
import type { User } from "../context/auth"
import logo from "../assets/TICKETO-LOGO.png"

export type ViewerRole = "visitor" | "cliente" | "organizador" | "superAdmin"

type NavItem = {
  label: string
  to: string
  end?: boolean
}

type NavbarProps = {
  role?: ViewerRole
  user?: User | null
  loading?: boolean
  onLoginClick?: () => void
  onLogoutClick?: () => void
}

const PUBLIC_ITEMS: NavItem[] = [{ label: "Inicio", to: "/", end: true }]

/*
 * Enlaces que dependen del rol. Se renderizan como enlaces de navegación,
 * no como botones de acción.
 */
const ROLE_ITEMS: Record<ViewerRole, NavItem[]> = {
  visitor: [],
  cliente: [],
  organizador: [{ label: "Administrar eventos", to: "/admin" }],
  superAdmin: [{ label: "Administrar eventos", to: "/admin" }],
}

const desktopLinkClass = ({ isActive }: NavLinkRenderProps) =>
  [
    "inline-flex h-9 items-center text-sm font-medium transition-colors",
    "focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-aqua-light/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-surface",
    isActive
      ? "text-text-primary underline decoration-aqua-light decoration-2 underline-offset-8"
      : "text-text-muted hover:text-text-primary",
  ].join(" ")

const mobileLinkClass = ({ isActive }: NavLinkRenderProps) =>
  [
    "flex min-h-11 items-center px-1 text-sm font-medium transition-colors",
    "focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2",
    "focus-visible:ring-aqua-light/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-surface",
    isActive
      ? "text-text-primary underline decoration-aqua-light decoration-2 underline-offset-4"
      : "text-text-muted hover:text-text-primary",
  ].join(" ")

const Navbar = ({
  role = "visitor",
  user = null,
  loading = false,
  onLoginClick,
  onLogoutClick,
}: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navItems = [...PUBLIC_ITEMS, ...ROLE_ITEMS[role]]
  const canLogin = !user
  const displayName = user ? user.username?.trim() || user.email : ""
  const initial = displayName.charAt(0).toUpperCase() || "?"

  const handleLogoutClick = () => {
    setIsMenuOpen(false)
    onLogoutClick?.()
  }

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
            <img
              src={logo}
              alt="TICKETO"
              className="size-10 object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-white">
              TICKETO
            </span>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <nav aria-label="Navegación principal">
              <ul className="flex items-center gap-5">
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

            {loading ? (
              <div
                role="status"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-bg-elevated px-3"
              >
                <span
                  aria-hidden="true"
                  className="size-6 animate-pulse rounded-full bg-border-subtle motion-reduce:animate-none"
                />
                <span
                  aria-hidden="true"
                  className="h-3 w-16 animate-pulse rounded bg-border-subtle motion-reduce:animate-none"
                />
                <span className="sr-only">Cargando sesión</span>
              </div>
            ) : user ? (
              <>
                <div className="inline-flex h-9 min-w-0 items-center gap-2 rounded-lg border border-border-subtle bg-bg-elevated px-2.5">
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-full bg-violet-deep text-xs font-bold text-text-primary"
                  >
                    {initial}
                  </span>
                  <span className="sr-only">Sesión iniciada como </span>
                  <span className="max-w-32 truncate text-sm font-medium text-text-primary">
                    {displayName}
                  </span>
                </div>
                {onLogoutClick && (
                  <button
                    type="button"
                    onClick={handleLogoutClick}
                    className="inline-flex h-9 items-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#b01d5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abfc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
                  >
                    Cerrar sesión
                  </button>
                )}
              </>
            ) : canLogin ? (
              <button
                type="button"
                onClick={onLoginClick}
                className="inline-flex h-9 items-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#b01d5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abfc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
              >
                Ingresar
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

              {loading ? (
                <li className="mt-1 border-t border-border-subtle pt-3">
                  <div
                    role="status"
                    className="flex min-h-11 items-center gap-2.5 px-1"
                  >
                    <span
                      aria-hidden="true"
                      className="size-7 animate-pulse rounded-full bg-border-subtle motion-reduce:animate-none"
                    />
                    <span
                      aria-hidden="true"
                      className="h-3 w-24 animate-pulse rounded bg-border-subtle motion-reduce:animate-none"
                    />
                    <span className="sr-only">Cargando sesión</span>
                  </div>
                </li>
              ) : user ? (
                <>
                  <li className="mt-1 border-t border-border-subtle pt-3">
                    <div className="flex min-h-11 items-center gap-2.5 px-1">
                      <span
                        aria-hidden="true"
                        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-deep text-xs font-bold text-text-primary"
                      >
                        {initial}
                      </span>
                      <span className="sr-only">Sesión iniciada como </span>
                      <span className="min-w-0 truncate text-sm font-medium text-text-primary">
                        {displayName}
                      </span>
                    </div>
                  </li>
                  {onLogoutClick && (
                    <li className="pt-1">
                      <button
                        type="button"
                        onClick={handleLogoutClick}
                        className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#b01d5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abfc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
                      >
                        Cerrar sesión
                      </button>
                    </li>
                  )}
                </>
              ) : canLogin ? (
                <li className="mt-1 border-t border-border-subtle pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false)
                      onLoginClick?.()
                    }}
                    className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[#92174c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#b01d5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0abfc] focus-visible:ring-offset-2 focus-visible:ring-offset-[#190a26]"
                  >
                    Ingresar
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
