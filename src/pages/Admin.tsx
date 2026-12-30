import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FC } from 'react'
import { useForm } from 'react-hook-form'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Add01Icon,
  Calendar03Icon,
  Delete02Icon,
  Edit01Icon,
  ImageAdd01Icon,
  Location01Icon,
  Search01Icon,
  Ticket01Icon,
} from '@hugeicons/core-free-icons'
import type { Event } from '../types/event'
import { formatEventDate, formatPrice, getEventStatus, statusLabel } from '../utils/eventFormatters'
import { useAuth } from '../context/auth'
import {
  createEvent,
  deleteEvent,
  getEventsByOrganizer,
  updateEvent,
  uploadEventImage,
  type EventPayload,
} from '../services/events.service'
import { Badge, Button, Field, IconButton, Modal, SectionHeading, TextInput, cn, fieldClass, spotlightCardStyle } from '../components/ui'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import LineSidebar from '../components/reactbits/LineSidebar'
import CountUp from '../components/reactbits/CountUp'

interface EventFormValues {
  title: string
  description: string
  category: string
  location: string
  date: string
  price: number
  capacity: number
  availableTickets: number
  image: string
}

const initialFormData: EventFormValues = {
  title: '',
  description: '',
  category: 'Musica & Recitales',
  location: '',
  date: '',
  price: 0,
  capacity: 0,
  availableTickets: 0,
  image: '',
}

const CATEGORIES = ['Musica & Recitales', 'Gastronomia & Ferias', 'Teatro & Stand Up', 'Otros']

// El backend acepta estos formatos y un máximo de 5 MB por imagen.
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const toDateTimeLocal = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 16)
}

const calculateOccupancy = (event: Event): number => {
  if (event.capacity <= 0) return 0
  const sold = Math.max(0, event.capacity - event.availableTickets)
  return Math.min(100, Math.round((sold / event.capacity) * 100))
}

const statusTone = {
  disponible: 'mint',
  agotado: 'neutral',
  cancelado: 'danger',
} as const

type EventsStatus = 'loading' | 'ready' | 'error'

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback

const Admin: FC = () => {
  const { user } = useAuth()
  const [events, setEvents] = useState<Event[]>([])
  const [eventsStatus, setEventsStatus] = useState<EventsStatus>('loading')
  const [eventsError, setEventsError] = useState('')
  const [actionError, setActionError] = useState('')
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('Todas')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [activeSection, setActiveSection] = useState(0)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageError, setImageError] = useState('')
  const [savedImageUrl, setSavedImageUrl] = useState('')
  const [imageInputKey, setImageInputKey] = useState(0)

  const listRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<EventFormValues>({
    defaultValues: initialFormData,
    mode: 'onTouched',
  })

  const imageFilePreview = useMemo(
    () => (imageFile ? URL.createObjectURL(imageFile) : ''),
    [imageFile],
  )

  useEffect(
    () => () => {
      if (imageFilePreview) URL.revokeObjectURL(imageFilePreview)
    },
    [imageFilePreview],
  )

  const imagePreview = imageFilePreview || savedImageUrl

  useEffect(() => {
    if (!user?._id) return

    const controller = new AbortController()

    const loadEvents = async () => {
      try {
        const data = await getEventsByOrganizer(user._id, controller.signal)
        setEvents(data.events ?? [])
        setEventsStatus('ready')
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setEventsError(getErrorMessage(error, 'No pudimos cargar tus eventos.'))
        setEventsStatus('error')
      }
    }

    void loadEvents()
    return () => controller.abort()
  }, [user?._id])

  const clearImageSelection = () => {
    setImageFile(null)
    setImageError('')
    setImageInputKey((key) => key + 1)
  }

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    setImageError('')

    if (!file) {
      setImageFile(null)
      return
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setImageError('Solo se permiten imágenes JPEG, PNG, GIF o WEBP.')
      event.target.value = ''
      return
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError('La imagen no puede superar los 5 MB.')
      event.target.value = ''
      return
    }

    setImageFile(file)
  }

  const handleOpenCreate = () => {
    setEditingId(null)
    setFormError('')
    setActionError('')
    clearImageSelection()
    setSavedImageUrl('')
    reset(initialFormData)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingId(null)
    setFormError('')
    clearImageSelection()
    setSavedImageUrl('')
    reset(initialFormData)
  }

  const handleEdit = (event: Event) => {
    setEditingId(event._id)
    setFormError('')
    setActionError('')
    clearImageSelection()
    setSavedImageUrl(event.image ?? '')
    reset({
      title: event.title,
      description: event.description ?? '',
      category: event.category || 'Otros',
      location: event.location,
      date: toDateTimeLocal(new Date(event.date)),
      price: event.price,
      capacity: event.capacity,
      availableTickets: event.availableTickets,
      image: event.image ?? '',
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Seguro que querés eliminar este evento?')) return

    setActionError('')
    try {
      await deleteEvent(id)
      setEvents((prev) => prev.filter((item) => item._id !== id))
    } catch (error) {
      setActionError(getErrorMessage(error, 'No pudimos eliminar el evento.'))
    }
  }

  const onSubmit = async (data: EventFormValues) => {
    const payload: EventPayload = {
      title: data.title.trim(),
      description: data.description.trim(),
      category: data.category,
      location: data.location.trim(),
      date: new Date(data.date).toISOString(),
      price: Number(data.price),
      capacity: Number(data.capacity),
      availableTickets: Number(data.availableTickets),
      image: data.image.trim() || undefined,
    }

    setSubmitting(true)
    setFormError('')
    try {
      const response = editingId
        ? await updateEvent(editingId, payload)
        : await createEvent(payload)

      const savedEvent = response.event

      if (editingId) {
        setEvents((prev) =>
          prev.map((item) => (item._id === editingId ? savedEvent : item)),
        )
      } else {
        setEvents((prev) => [savedEvent, ...prev])
        // Si la subida falla, el reintento tiene que actualizar este evento y no crear otro.
        setEditingId(savedEvent._id)
      }

      if (imageFile) {
        try {
          const uploadResponse = await uploadEventImage(savedEvent._id, imageFile)
          const uploadedEvent = uploadResponse.event
          setEvents((prev) =>
            prev.map((item) => (item._id === uploadedEvent._id ? uploadedEvent : item)),
          )
        } catch (uploadError) {
          setFormError(
            `El evento se guardó, pero no pudimos subir la imagen. ${getErrorMessage(uploadError, 'Intentá de nuevo.')}`,
          )
          return
        }
      }

      handleCloseModal()
    } catch (error) {
      setFormError(getErrorMessage(error, 'No pudimos guardar el evento.'))
    } finally {
      setSubmitting(false)
    }
  }

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    return events.filter((event) => {
      const matchesSearch = !query || `${event.title} ${event.location}`.toLowerCase().includes(query)
      const matchesCategory = categoryFilter === 'Todas' || (event.category || 'Otros') === categoryFilter
      const matchesStatus = statusFilter === 'Todos' || getEventStatus(event) === statusFilter
      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [events, search, categoryFilter, statusFilter])

  const stats = useMemo(() => {
    const totalCapacity = events.reduce((sum, event) => sum + event.capacity, 0)
    const totalAvailable = events.reduce((sum, event) => sum + event.availableTickets, 0)
    const sold = Math.max(0, totalCapacity - totalAvailable)
    const occupancy = totalCapacity > 0 ? Math.round((sold / totalCapacity) * 100) : 0
    const active = events.filter((event) => getEventStatus(event) === 'disponible').length
    return { total: events.length, active, sold, occupancy }
  }, [events])

  const filterSelect =
    'h-full rounded-xl border border-line bg-ink/70 px-3 text-xs text-fg outline-none focus:border-cyan-accent'

  return (
    <div className="bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-aqua-accent uppercase">
              {user?.role === 'superAdmin' ? 'Panel superAdmin' : 'Panel de gestión'}
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Tus eventos, en orden.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Creá fechas, editá detalles y seguí la ocupación de cada evento.
              {user?.username ? ` Hola, ${user.username}.` : ''}
            </p>
          </div>
          <Button type="button" onClick={handleOpenCreate} size="lg">
            <HugeiconsIcon icon={Add01Icon} size={17} />
            Nuevo evento
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-line bg-surface p-3">
              <p className="px-3 pt-2 text-[10px] font-semibold tracking-widest text-muted uppercase">
                Navegación
              </p>
              <LineSidebar
                items={['Resumen', 'Mis eventos', 'Nuevo evento']}
                defaultActive={0}
                accentColor="#48bfe3"
                textColor="#a1a1a1"
                markerColor="rgba(255, 255, 255, 0.16)"
                fontSize={0.95}
                itemGap={16}
                proximityRadius={90}
                maxShift={8}
                markerLength={22}
                markerGap={10}
                onItemClick={(index) => {
                  if (index === 2) {
                    handleOpenCreate()
                    return
                  }
                  setActiveSection(index)
                  listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              />
              <p className="mt-4 rounded-xl border border-line bg-ink/50 p-3 text-[11px] leading-relaxed text-muted">
                Los cambios se guardan en la API. Los eventos eliminados dejan de mostrarse en la
                cartelera pública.
              </p>
            </div>
          </aside>

          <div ref={listRef} className="min-w-0 space-y-8 scroll-mt-24">
            {/* Stats */}
            <section aria-label="Resumen" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Eventos publicados', value: stats.total, suffix: '', helper: 'en tu cartelera' },
                { label: 'Activos', value: stats.active, suffix: '', helper: 'con stock disponible' },
                { label: 'Entradas vendidas', value: stats.sold, suffix: '', helper: 'acumuladas' },
                { label: 'Ocupación promedio', value: stats.occupancy, suffix: '%', helper: 'sobre capacidad total' },
              ].map((stat) => (
                <SpotlightCard
                  key={stat.label}
                  theme="dark"
                  spotlightColor="#56cfe1"
                  intensity={0.1}
                  borderGlow={0.55}
                  className="rounded-2xl! p-5!"
                  style={spotlightCardStyle}
                >
                  <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-fg">
                    <CountUp to={stat.value} suffix={stat.suffix} duration={1.3} />
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.helper}</p>
                </SpotlightCard>
              ))}
            </section>

            <section ref={listRef}>
              <SectionHeading
                eyebrow={activeSection === 0 ? 'Vista general' : 'Gestión'}
                title="Mis eventos"
                description="Buscá, filtrá y editá tus fechas publicadas."
              />

              {actionError ? (
                <p
                  role="alert"
                  className="mt-4 rounded-2xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger"
                >
                  {actionError}
                </p>
              ) : null}

              <div className="mt-6 rounded-2xl border border-line bg-surface">
                <div className="flex flex-col gap-3 border-b border-line p-4 md:flex-row md:items-center">
                  <div className="relative flex-1">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted">
                      <HugeiconsIcon icon={Search01Icon} size={16} />
                    </span>
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Buscar por título o lugar…"
                      aria-label="Buscar eventos"
                      className={cn(fieldClass, 'h-10 py-0 pl-9')}
                    />
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={categoryFilter}
                      onChange={(event) => setCategoryFilter(event.target.value)}
                      aria-label="Filtrar por categoría"
                      className={cn(filterSelect, 'h-10')}
                    >
                      <option value="Todas">Todas las categorías</option>
                      {CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                      aria-label="Filtrar por estado"
                      className={cn(filterSelect, 'h-10')}
                    >
                      <option value="Todos">Todos los estados</option>
                      <option value="disponible">Disponible</option>
                      <option value="agotado">Agotado</option>
                    </select>
                  </div>
                </div>

                {eventsStatus === 'loading' ? (
                  <div className="px-6 py-16 text-center text-sm text-muted">
                    Cargando tus eventos…
                  </div>
                ) : eventsStatus === 'error' ? (
                  <div role="alert" className="px-6 py-16 text-center text-sm text-danger">
                    {eventsError}
                  </div>
                ) : filteredEvents.length === 0 ? (
                  <div className="px-6 py-16 text-center">
                    <HugeiconsIcon icon={Ticket01Icon} size={34} className="mx-auto text-muted/50" />
                    <p className="mt-3 font-display text-lg font-bold">No hay eventos con esos filtros</p>
                    <p className="mt-1 text-sm text-muted">Probá limpiando la búsqueda o creá un evento nuevo.</p>
                  </div>
                ) : (
                  <>
                    {/* Desktop table */}
                    <div className="hidden overflow-x-auto md:block">
                      <table className="w-full text-left text-sm">
                        <thead className="border-b border-line bg-ink/40 text-[10px] font-semibold tracking-widest text-muted uppercase">
                          <tr>
                            <th className="px-4 py-3">Evento</th>
                            <th className="px-4 py-3">Fecha y lugar</th>
                            <th className="px-4 py-3">Estado</th>
                            <th className="px-4 py-3">Ocupación</th>
                            <th className="px-4 py-3 text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line/60">
                          {filteredEvents.map((event) => {
                            const occupancy = calculateOccupancy(event)
                            const status = getEventStatus(event)
                            return (
                              <tr key={event._id} className="align-middle transition-colors hover:bg-elevated/60">
                                <td className="px-4 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-elevated">
                                      {event.image ? (
                                        <img src={event.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                                      ) : null}
                                    </div>
                                    <div className="min-w-0">
                                      <p className="line-clamp-1 max-w-56 font-semibold text-fg">
                                        {event.title}
                                      </p>
                                      <p className="mt-0.5 text-xs text-muted">
                                        {event.category || 'Otros'} · {formatPrice(event.price)}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-4 text-xs text-muted">
                                  <p className="flex items-center gap-1.5 text-fg/90">
                                    <HugeiconsIcon icon={Calendar03Icon} size={16} className="text-aqua-accent" />
                                    {formatEventDate(event.date)}
                                  </p>
                                  <p className="mt-1 flex items-center gap-1.5">
                                    <HugeiconsIcon icon={Location01Icon} size={16} className="text-aqua-accent" />
                                    <span className="line-clamp-1 max-w-52">{event.location}</span>
                                  </p>
                                </td>
                                <td className="px-4 py-4">
                                  <Badge tone={statusTone[status]}>{statusLabel(status)}</Badge>
                                </td>
                                <td className="px-4 py-4">
                                  <div className="w-28">
                                    <div className="flex justify-between text-[11px] text-muted">
                                      <span>{occupancy}%</span>
                                      <span>
                                        {event.availableTickets}/{event.capacity}
                                      </span>
                                    </div>
                                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                                      <div
                                        className="h-full rounded-full bg-gradient-to-r from-violet-deep via-indigo-accent to-aqua-accent"
                                        style={{ width: `${occupancy}%` }}
                                      />
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-4">
                                  <div className="flex justify-end gap-2">
                                    <IconButton label="Editar evento" onClick={() => handleEdit(event)}>
                                      <HugeiconsIcon icon={Edit01Icon} size={16} />
                                    </IconButton>
                                    <IconButton
                                      label="Eliminar evento"
                                      onClick={() => handleDelete(event._id)}
                                      className="hover:border-danger/50 hover:text-danger"
                                    >
                                      <HugeiconsIcon icon={Delete02Icon} size={16} />
                                    </IconButton>
                                  </div>
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile cards */}
                    <div className="divide-y divide-line/60 md:hidden">
                      {filteredEvents.map((event) => {
                        const occupancy = calculateOccupancy(event)
                        const status = getEventStatus(event)
                        return (
                          <article key={event._id} className="p-4">
                            <div className="flex gap-3">
                              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-elevated">
                                {event.image ? (
                                  <img src={event.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                                ) : null}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <h3 className="line-clamp-2 font-semibold text-fg">{event.title}</h3>
                                  <Badge tone={statusTone[status]}>{statusLabel(status)}</Badge>
                                </div>
                                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
                                  <HugeiconsIcon icon={Calendar03Icon} size={16} className="text-aqua-accent" />
                                  {formatEventDate(event.date)}
                                </p>
                                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                                  <HugeiconsIcon icon={Location01Icon} size={16} className="shrink-0 text-aqua-accent" />
                                  <span className="line-clamp-1">{event.location}</span>
                                </p>
                              </div>
                            </div>
                            <div className="mt-3 flex items-center gap-3">
                              <div className="flex-1">
                                <div className="flex justify-between text-[11px] text-muted">
                                  <span>Ocupación {occupancy}%</span>
                                  <span>
                                    {event.availableTickets}/{event.capacity} disponibles
                                  </span>
                                </div>
                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                                  <div className="h-full rounded-full bg-gradient-to-r from-violet-deep via-indigo-accent to-aqua-accent" style={{ width: `${occupancy}%` }} />
                                </div>
                              </div>
                              <IconButton label="Editar evento" onClick={() => handleEdit(event)}>
                                <HugeiconsIcon icon={Edit01Icon} size={16} />
                              </IconButton>
                              <IconButton
                                label="Eliminar evento"
                                onClick={() => handleDelete(event._id)}
                                className="hover:border-danger/50 hover:text-danger"
                              >
                                <HugeiconsIcon icon={Delete02Icon} size={16} />
                              </IconButton>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>

      {isModalOpen ? (
        <Modal
          open
          onClose={handleCloseModal}
          title={editingId ? 'Editar evento' : 'Nuevo evento'}
          description={editingId ? 'Actualizá los datos de la fecha.' : 'Completá los datos principales para publicar tu fecha.'}
          className="w-[min(54rem,94vw)]"
        >
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Título" htmlFor="event-title" error={errors.title?.message} className="sm:col-span-2">
                <TextInput
                  id="event-title"
                  placeholder="Ej. Noche de Rock en el Anfiteatro"
                  invalid={Boolean(errors.title)}
                  {...register('title', {
                    required: 'El título es obligatorio.',
                    validate: (value) => value.trim().length > 0 || 'El título no puede quedar vacío.',
                  })}
                />
              </Field>

              <Field label="Categoría" htmlFor="event-category" error={errors.category?.message}>
                <select
                  id="event-category"
                  className={cn(fieldClass, 'h-[46px]')}
                  {...register('category', { required: 'Elegí una categoría.' })}
                >
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Fecha y hora" htmlFor="event-date" error={errors.date?.message}>
                <TextInput
                  id="event-date"
                  type="datetime-local"
                  invalid={Boolean(errors.date)}
                  {...register('date', { required: 'La fecha es obligatoria.' })}
                />
              </Field>

              <Field
                label="Ubicación"
                htmlFor="event-location"
                error={errors.location?.message}
                className="sm:col-span-2"
              >
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                    <HugeiconsIcon icon={Location01Icon} size={16} />
                  </span>
                  <TextInput
                    id="event-location"
                    placeholder="Ej. Anfiteatro Municipal, Av. Costanera 1200, Rosario"
                    className="pl-10"
                    invalid={Boolean(errors.location)}
                    {...register('location', {
                      required: 'La ubicación es obligatoria.',
                      validate: (value) => value.trim().length > 0 || 'La ubicación no puede quedar vacía.',
                    })}
                  />
                </div>
              </Field>

              <Field label="Precio ($)" htmlFor="event-price" error={errors.price?.message}>
                <TextInput
                  id="event-price"
                  type="number"
                  min={0}
                  placeholder="15000"
                  invalid={Boolean(errors.price)}
                  {...register('price', {
                    required: 'Ingresá un precio.',
                    min: { value: 0, message: 'El precio no puede ser negativo.' },
                    valueAsNumber: true,
                  })}
                />
              </Field>

              <Field label="Capacidad total" htmlFor="event-capacity" error={errors.capacity?.message}>
                <TextInput
                  id="event-capacity"
                  type="number"
                  min={1}
                  placeholder="250"
                  invalid={Boolean(errors.capacity)}
                  {...register('capacity', {
                    required: 'Ingresá la capacidad.',
                    min: { value: 1, message: 'La capacidad debe ser mayor a 0.' },
                    valueAsNumber: true,
                  })}
                />
              </Field>

              <Field
                label="Entradas disponibles"
                htmlFor="event-available"
                error={errors.availableTickets?.message}
              >
                <TextInput
                  id="event-available"
                  type="number"
                  min={0}
                  placeholder="200"
                  invalid={Boolean(errors.availableTickets)}
                  {...register('availableTickets', {
                    required: 'Ingresá las entradas disponibles.',
                    min: { value: 0, message: 'No puede ser negativo.' },
                    valueAsNumber: true,
                    validate: (value) =>
                      value <= Number(getValues('capacity')) ||
                      'Las entradas disponibles no pueden superar la capacidad total.',
                  })}
                />
              </Field>

              <Field label="Imagen (URL)" htmlFor="event-image" error={errors.image?.message}>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                    <HugeiconsIcon icon={ImageAdd01Icon} size={16} />
                  </span>
                  <TextInput
                    id="event-image"
                    placeholder="https://… o /images/events/event-01.webp"
                    className="pl-10"
                    invalid={Boolean(errors.image)}
                    {...register('image', {
                      pattern: {
                        value: /^(https?:\/\/|\/).+/,
                        message: 'Ingresá una URL válida (http(s):// o una ruta local).',
                      },
                    })}
                  />
                </div>
              </Field>

              <Field
                label="Subir imagen"
                htmlFor="event-image-file"
                error={imageError}
                hint={
                  <span className="text-[10px] text-muted">
                    JPEG, PNG, GIF o WEBP · máx. 5 MB
                  </span>
                }
                className="sm:col-span-2"
              >
                <div className="space-y-3">
                  <input
                    key={imageInputKey}
                    id="event-image-file"
                    type="file"
                    accept={ALLOWED_IMAGE_TYPES.join(',')}
                    aria-invalid={imageError ? true : undefined}
                    onChange={handleImageChange}
                    className={cn(
                      fieldClass,
                      'cursor-pointer text-xs file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-violet-deep file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-fg hover:border-fg/15',
                    )}
                  />
                  {imagePreview ? (
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-ink/60 p-3">
                      <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-line bg-elevated">
                        <img
                          src={imagePreview}
                          alt="Vista previa del evento"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 text-xs text-muted">
                        <p className="truncate font-semibold text-fg">
                          {imageFile ? imageFile.name : 'Imagen actual'}
                        </p>
                        {imageFile ? (
                          <button
                            type="button"
                            onClick={clearImageSelection}
                            className="mt-1 cursor-pointer font-semibold text-danger hover:underline"
                          >
                            Quitar archivo
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </div>
              </Field>

              <Field
                label="Descripción"
                htmlFor="event-description"
                error={errors.description?.message}
                className="sm:col-span-2"
              >
                <textarea
                  id="event-description"
                  rows={3}
                  placeholder="Contá de qué se trata el evento…"
                  className={cn(fieldClass, 'resize-y')}
                  {...register('description')}
                />
              </Field>
            </div>

            {formError ? (
              <p
                role="alert"
                className="rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-sm text-danger"
              >
                {formError}
              </p>
            ) : null}

            <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
              <Button type="button" variant="ghost" onClick={handleCloseModal} disabled={submitting}>
                Cancelar
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting
                  ? editingId
                    ? 'Guardando…'
                    : 'Creando…'
                  : editingId
                    ? 'Guardar cambios'
                    : 'Crear evento'}
              </Button>
            </div>
          </form>
        </Modal>
      ) : null}
    </div>
  )
}

export default Admin
