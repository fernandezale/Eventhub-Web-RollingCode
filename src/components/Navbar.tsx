import { useState } from 'react'
import { Link, NavLink, type NavLinkRenderProps } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Cancel01Icon,
  Login03Icon,
  Logout01Icon,
  Menu01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import logo from '../assets/TICKETO-LOGO.png'
import { cn } from './ui'

export type ViewerRole = 'visitor' | 'cliente' | 'organizador' | 'superAdmin'

type NavbarProps = {
  role?: ViewerRole
  username?: string
  onLoginClick?: () => void
  onLogoutClick?: () => void
}

const linkClass = ({ isActive }: NavLinkRenderProps) =>
  cn(
    'inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors',
    isActive
      ? 'bg-elevated text-fg'
      : 'text-muted hover:bg-elevated hover:text-fg',
  )

const ROLE_LABEL: Record<ViewerRole, string> = {
  visitor: 'Visitante',
  cliente: 'Cliente',
  organizador: 'Organizador',
  superAdmin: 'SuperAdmin',
}

const Navbar = ({
  role = 'visitor',
  username,
  onLoginClick,
  onLogoutClick,
}: NavbarProps) => {
  const [open, setOpen] = useState(false)
  const canManage = role === 'organizador' || role === 'superAdmin'

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={close} className="flex items-center gap-2.5 rounded-lg">
          <img src={logo} alt="" className="size-9 object-contain" />
          <span className="font-display text-lg font-extrabold tracking-tight">
            Ticketo
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
          <a
            href="/#eventos"
            className="inline-flex h-9 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-fg"
          >
            Eventos
          </a>
          <a
            href="/#como-funciona"
            className="inline-flex h-9 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-fg"
          >
            Cómo funciona
          </a>
          {canManage ? (
            <NavLink to="/admin" className={linkClass}>
              Administrar
            </NavLink>
          ) : null}
          {role === 'superAdmin' ? (
            <NavLink to="/usuarios" className={linkClass}>
              Usuarios
            </NavLink>
          ) : null}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {role === 'visitor' ? (
            <button
              type="button"
              onClick={onLoginClick}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-violet-deep px-4 text-sm font-semibold text-fg transition-colors hover:bg-violet-mid"
            >
              <HugeiconsIcon icon={Login03Icon} size={16} strokeWidth={1.8} />
              Ingresar
            </button>
          ) : (
            <>
              <Link
                to="/panel"
                aria-label="Ir a mi panel"
                className="flex items-center gap-2 border-l border-line pl-3 transition-colors hover:text-aqua-accent"
              >
                <span className="grid size-8 place-items-center rounded-full bg-cyan-accent/10 font-display text-xs font-bold text-cyan-accent">
                  {(username || role).slice(0, 1).toUpperCase()}
                </span>
                <span className="leading-tight">
                  <span className="block max-w-32 truncate text-xs font-semibold text-fg">
                    {username || ROLE_LABEL[role]}
                  </span>
                  <span className="block text-[10px] text-muted uppercase">
                    {ROLE_LABEL[role]}
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={onLogoutClick}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold text-muted transition-colors hover:border-danger/50 hover:text-danger"
              >
                <HugeiconsIcon icon={Logout01Icon} size={15} strokeWidth={1.8} />
                Salir
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line text-fg md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((value) => !value)}
        >
          <HugeiconsIcon
            icon={open ? Cancel01Icon : Menu01Icon}
            size={19}
            strokeWidth={1.8}
          />
        </button>
      </div>

      {open ? (
        <div id="menu-movil" className="border-t border-line bg-surface px-4 py-4 md:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={close}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-fg hover:bg-elevated"
            >
              Inicio
            </Link>
            <a
              href="/#eventos"
              onClick={close}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-fg"
            >
              Eventos
            </a>
            <a
              href="/#como-funciona"
              onClick={close}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-fg"
            >
              Cómo funciona
            </a>
            {role !== 'visitor' ? (
              <Link
                to="/panel"
                onClick={close}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-fg"
              >
                Mi panel
              </Link>
            ) : null}
            {canManage ? (
              <Link
                to="/admin"
                onClick={close}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-fg"
              >
                Administrar eventos
              </Link>
            ) : null}
            {role === 'superAdmin' ? (
              <Link
                to="/usuarios"
                onClick={close}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-fg"
              >
                Usuarios
              </Link>
            ) : null}
          </nav>
          <div className="mt-4 border-t border-line pt-4">
            {role === 'visitor' ? (
              <button
                type="button"
                onClick={() => {
                  close()
                  onLoginClick?.()
                }}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-violet-deep text-sm font-semibold text-fg"
              >
                <HugeiconsIcon icon={Ticket01Icon} size={16} strokeWidth={1.8} />
                Ingresar
              </button>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-sm font-semibold text-fg">
                  {username || ROLE_LABEL[role]}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    close()
                    onLogoutClick?.()
                  }}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold text-muted"
                >
                  Cerrar sesión
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
