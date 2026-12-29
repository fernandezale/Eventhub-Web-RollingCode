import { useEffect, useMemo, useState, type FC } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  AlertCircleIcon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  RefreshIcon,
  Search01Icon,
  Shield01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons'
import { useAuth, type User } from '../context/auth'
import {
  changeUserRole,
  getUsers,
  type UserRecord,
} from '../services/users.service'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import CountUp from '../components/reactbits/CountUp'
import {
  Badge,
  Button,
  SectionHeading,
  TextInput,
  cn,
  spotlightCardStyle,
} from '../components/ui'

type LoadStatus = 'loading' | 'ready' | 'error'

type RoleMeta = {
  value: User['role']
  label: string
  tone: 'neutral' | 'gold' | 'berry'
  spotlight: string
}

const ROLES: RoleMeta[] = [
  { value: 'cliente', label: 'Cliente', tone: 'neutral', spotlight: '#4ea8de' },
  { value: 'organizador', label: 'Organizador', tone: 'gold', spotlight: '#56cfe1' },
  { value: 'superAdmin', label: 'SuperAdmin', tone: 'berry', spotlight: '#7400b8' },
]

const getRoleMeta = (role: User['role']) =>
  ROLES.find((item) => item.value === role) ?? ROLES[0]

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const formatCreatedAt = (value?: string) => {
  if (!value) return 'Sin fecha'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Sin fecha' : dateFormatter.format(date)
}

const getInitials = (user: UserRecord) =>
  (user.username || user.email).slice(0, 1).toUpperCase()

const getDisplayName = (user: UserRecord) => user.username || 'Sin nombre'

const roleSelectClass =
  'h-10 w-full rounded-xl border border-line bg-ink/70 px-3 text-xs text-fg outline-none transition-colors focus:border-cyan-accent disabled:cursor-not-allowed disabled:opacity-50'

const UsersPage: FC = () => {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState<UserRecord[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<'todos' | User['role']>('todos')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadUsers = async () => {
      try {
        const data = await getUsers(controller.signal)
        setUsers(Array.isArray(data.users) ? data.users : [])
        setStatus('ready')
      } catch (loadError) {
        if (loadError instanceof DOMException && loadError.name === 'AbortError') return
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'No pudimos cargar los usuarios.',
        )
        setStatus('error')
      }
    }

    void loadUsers()
    return () => controller.abort()
  }, [reloadKey])

  const reload = () => {
    setStatus('loading')
    setError('')
    setReloadKey((value) => value + 1)
  }

  const stats = useMemo(() => {
    const byRole = (role: User['role']) =>
      users.filter((item) => item.role === role).length

    return [
      { label: 'Usuarios totales', value: users.length, helper: 'cuentas registradas' },
      { label: 'Clientes', value: byRole('cliente'), helper: 'pueden comprar entradas' },
      { label: 'Organizadores', value: byRole('organizador'), helper: 'publican eventos' },
      { label: 'SuperAdmin', value: byRole('superAdmin'), helper: 'administran la plataforma' },
    ]
  }, [users])

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()

    return users.filter((item) => {
      const matchesSearch =
        !query ||
        `${item.username ?? ''} ${item.email ?? ''}`.toLowerCase().includes(query)
      const matchesRole = roleFilter === 'todos' || item.role === roleFilter
      return matchesSearch && matchesRole
    })
  }, [users, search, roleFilter])

  const handleRoleChange = async (
    target: UserRecord,
    nextRole: User['role'],
  ) => {
    if (nextRole === target.role) return

    const nextLabel = getRoleMeta(nextRole).label
    const targetName = target.username || target.email
    if (
      !window.confirm(
        `¿Cambiar el rol de ${targetName} a ${nextLabel}?`,
      )
    ) {
      return
    }

    setActionError('')
    setNotice('')
    setUpdatingId(target._id)
    try {
      const data = await changeUserRole(target._id, nextRole)
      setUsers((prev) =>
        prev.map((item) =>
          item._id === target._id ? { ...item, ...data.user } : item,
        ),
      )
      setNotice(`El rol de ${targetName} ahora es ${nextLabel}.`)
    } catch (changeError) {
      setActionError(
        changeError instanceof Error
          ? changeError.message
          : 'No pudimos cambiar el rol del usuario.',
      )
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-line bg-surface/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(116,0,184,0.18),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-aqua-accent uppercase">
            Administración
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-fg sm:text-5xl">
            Usuarios y roles.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Revisá las cuentas registradas y asigná el rol que corresponde a cada
            persona. Los cambios se aplican al instante en la plataforma.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {status === 'loading' ? (
          <div role="status" aria-live="polite">
            <span className="sr-only">Cargando usuarios…</span>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 animate-pulse rounded-2xl border border-line bg-surface"
                />
              ))}
            </div>
            <div
              className="mt-8 h-80 animate-pulse rounded-2xl border border-line bg-surface"
              aria-hidden="true"
            />
          </div>
        ) : null}

        {status === 'error' ? (
          <SpotlightCard
            theme="dark"
            spotlightColor="#56cfe1"
            intensity={0.1}
            borderGlow={0.5}
            spotlightSize={340}
            softness={0.8}
            className="rounded-2xl! p-0!"
            style={spotlightCardStyle}
          >
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <span className="grid size-12 place-items-center rounded-2xl border border-danger/35 bg-danger/10 text-danger">
                <HugeiconsIcon icon={AlertCircleIcon} size={22} strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 text-xl font-bold tracking-[-0.02em] text-fg">
                No pudimos cargar los usuarios.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {error || 'Revisá tu conexión e intentá de nuevo.'}
              </p>
              <Button type="button" className="mt-6" onClick={reload}>
                <HugeiconsIcon icon={RefreshIcon} size={16} strokeWidth={1.8} />
                Volver a intentar
              </Button>
            </div>
          </SpotlightCard>
        ) : null}

        {status === 'ready' ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <SpotlightCard
                  key={stat.label}
                  theme="dark"
                  spotlightColor="#56cfe1"
                  intensity={0.1}
                  borderGlow={0.55}
                  spotlightSize={260}
                  softness={0.8}
                  className="rounded-2xl! p-5!"
                  style={spotlightCardStyle}
                >
                  <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-fg">
                    <CountUp to={stat.value} duration={1.1} />
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.helper}</p>
                </SpotlightCard>
              ))}
            </div>

            <div className="mt-10">
              <SectionHeading
                eyebrow="Cuentas registradas"
                title="Listado de usuarios"
                description="Buscá por nombre o email y filtrá según el rol actual."
                action={
                  <Button type="button" variant="secondary" size="sm" onClick={reload}>
                    <HugeiconsIcon icon={RefreshIcon} size={15} strokeWidth={1.8} />
                    Actualizar
                  </Button>
                }
              />

              {actionError ? (
                <p
                  role="alert"
                  className="mt-4 rounded-2xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger"
                >
                  {actionError}
                </p>
              ) : null}

              {notice ? (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-2xl border border-mint-accent/35 bg-mint-accent/10 px-4 py-3 text-sm text-mint-accent"
                >
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={17}
                    strokeWidth={1.8}
                  />
                  {notice}
                </p>
              ) : null}

              <div className="mt-6 rounded-2xl border border-line bg-surface">
                <div className="flex flex-col gap-3 border-b border-line p-4 md:flex-row md:items-center">
                  <div className="relative flex-1">
                    <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                      <HugeiconsIcon icon={Search01Icon} size={16} />
                    </span>
                    <TextInput
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Buscar por nombre o email…"
                      aria-label="Buscar usuarios"
                      className="h-10 py-0 pl-9"
                    />
                  </div>
                  <select
                    value={roleFilter}
                    onChange={(event) =>
                      setRoleFilter(event.target.value as 'todos' | User['role'])
                    }
                    aria-label="Filtrar por rol"
                    className="h-10 rounded-xl border border-line bg-ink/70 px-3 text-xs text-fg outline-none focus:border-cyan-accent"
                  >
                    <option value="todos">Todos los roles</option>
                    {ROLES.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </div>

                {filteredUsers.length === 0 ? (
                  <div className="px-6 py-16 text-center">
                    <HugeiconsIcon
                      icon={UserGroupIcon}
                      size={34}
                      className="mx-auto text-muted/50"
                    />
                    <p className="mt-3 font-display text-lg font-bold">
                      No hay usuarios con esos filtros
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Probá limpiando la búsqueda o cambiando el rol seleccionado.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="hidden overflow-x-auto md:block">
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-line bg-ink/40 text-[10px] font-semibold tracking-widest text-muted uppercase">
                          <tr>
                            <th className="px-4 py-3">Usuario</th>
                            <th className="px-4 py-3">Rol actual</th>
                            <th className="px-4 py-3">Verificación</th>
                            <th className="px-4 py-3">Alta</th>
                            <th className="px-4 py-3 text-right">Cambiar rol</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line/60">
                          {filteredUsers.map((item) => {
                            const meta = getRoleMeta(item.role)
                            const isSelf = item._id === currentUser?._id
                            const updating = updatingId === item._id
                            return (
                              <tr
                                key={item._id}
                                className="align-middle transition-colors hover:bg-elevated/60"
                              >
                                <td className="px-4 py-4">
                                  <div className="flex items-center gap-3">
                                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-ink font-display text-sm font-bold text-aqua-accent">
                                      {getInitials(item)}
                                    </span>
                                    <div className="min-w-0">
                                      <p className="flex items-center gap-2 font-semibold text-fg">
                                        <span className="line-clamp-1">
                                          {getDisplayName(item)}
                                        </span>
                                        {isSelf ? (
                                          <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold text-muted uppercase">
                                            Vos
                                          </span>
                                        ) : null}
                                      </p>
                                      <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                                        {item.email}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-4">
                                  <Badge tone={meta.tone}>{meta.label}</Badge>
                                </td>
                                <td className="px-4 py-4">
                                  {item.emailVerified ? (
                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mint-accent">
                                      <HugeiconsIcon
                                        icon={CheckmarkCircle02Icon}
                                        size={15}
                                        strokeWidth={1.8}
                                      />
                                      Verificado
                                    </span>
                                  ) : (
                                    <span className="text-xs text-muted">Pendiente</span>
                                  )}
                                </td>
                                <td className="px-4 py-4 text-xs text-muted">
                                  <span className="inline-flex items-center gap-1.5">
                                    <HugeiconsIcon
                                      icon={Calendar03Icon}
                                      size={15}
                                      strokeWidth={1.8}
                                      className="text-aqua-accent"
                                    />
                                    {formatCreatedAt(item.createdAt)}
                                  </span>
                                </td>
                                <td className="px-4 py-4">
                                  <div className="ml-auto w-44">
                                    <select
                                      value={item.role}
                                      disabled={isSelf || updating}
                                      onChange={(event) =>
                                        void handleRoleChange(
                                          item,
                                          event.target.value as User['role'],
                                        )
                                      }
                                      aria-label={`Cambiar rol de ${getDisplayName(item)}`}
                                      title={
                                        isSelf
                                          ? 'No podés cambiar tu propio rol'
                                          : undefined
                                      }
                                      className={roleSelectClass}
                                    >
                                      {ROLES.map((role) => (
                                        <option key={role.value} value={role.value}>
                                          {updating && item.role === role.value
                                            ? 'Guardando…'
                                            : role.label}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="divide-y divide-line/60 md:hidden">
                      {filteredUsers.map((item) => {
                        const meta = getRoleMeta(item.role)
                        const isSelf = item._id === currentUser?._id
                        const updating = updatingId === item._id
                        return (
                          <article key={item._id} className="p-4">
                            <div className="flex items-start gap-3">
                              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-ink font-display text-sm font-bold text-aqua-accent">
                                {getInitials(item)}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <h3 className="flex items-center gap-2 font-semibold text-fg">
                                      <span className="line-clamp-1">
                                        {getDisplayName(item)}
                                      </span>
                                      {isSelf ? (
                                        <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold text-muted uppercase">
                                          Vos
                                        </span>
                                      ) : null}
                                    </h3>
                                    <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                                      {item.email}
                                    </p>
                                  </div>
                                  <Badge tone={meta.tone}>{meta.label}</Badge>
                                </div>
                                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                                  <span className="inline-flex items-center gap-1.5">
                                    <HugeiconsIcon
                                      icon={Calendar03Icon}
                                      size={14}
                                      strokeWidth={1.8}
                                      className="text-aqua-accent"
                                    />
                                    {formatCreatedAt(item.createdAt)}
                                  </span>
                                  <span
                                    className={cn(
                                      'inline-flex items-center gap-1.5',
                                      item.emailVerified && 'text-mint-accent',
                                    )}
                                  >
                                    {item.emailVerified ? (
                                      <HugeiconsIcon
                                        icon={CheckmarkCircle02Icon}
                                        size={14}
                                        strokeWidth={1.8}
                                      />
                                    ) : (
                                      <HugeiconsIcon
                                        icon={Shield01Icon}
                                        size={14}
                                        strokeWidth={1.8}
                                      />
                                    )}
                                    {item.emailVerified ? 'Verificado' : 'Pendiente'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            {!isSelf ? (
                              <div className="mt-4">
                                <label
                                  htmlFor={`role-${item._id}`}
                                  className="mb-1.5 block text-[10px] font-semibold tracking-widest text-muted uppercase"
                                >
                                  Cambiar rol
                                </label>
                                <select
                                  id={`role-${item._id}`}
                                  value={item.role}
                                  disabled={updating}
                                  onChange={(event) =>
                                    void handleRoleChange(
                                      item,
                                      event.target.value as User['role'],
                                    )
                                  }
                                  className={roleSelectClass}
                                >
                                  {ROLES.map((role) => (
                                    <option key={role.value} value={role.value}>
                                      {role.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ) : (
                              <p className="mt-3 text-xs text-muted">
                                No podés cambiar tu propio rol.
                              </p>
                            )}
                          </article>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        ) : null}
      </section>
    </div>
  )
}

export default UsersPage
