import { useEffect, useRef, useState, type FC } from 'react';
import { useForm } from 'react-hook-form';
import { placeholderEvents } from '../data/PlaceholderEvents';
import type { Event } from '../types/event';
import { formatEventDate } from '../utils/eventFormatters';

// Tipo específico para los valores del formulario (fechas como string por datetime-local)
interface EventFormValues {
  id: string;
  title: string;
  description: string;
  category: Event['category'];
  artist: string;
  location: {
    name: string;
    address: string;
    city: string;
  };
  date: string;
  price: number;
  capacity: number;
  availableTickets: number;
  status: Event['status'];
  imageUrl: string;
}

const initialFormData: EventFormValues = {
  id: '',
  title: '',
  description: '',
  category: 'Otros',
  artist: '',
  location: {
    name: '',
    address: '',
    city: '',
  },
  date: '',
  price: 0,
  capacity: 0,
  availableTickets: 0,
  status: 'disponible',
  imageUrl: '',
};

const toDateTimeLocal = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
};

const Admin: FC = () => {
  const [events, setEvents] = useState<Event[]>(placeholderEvents);

  // Estado para controlar la apertura del modal de creación de evento
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isModalOpen && dialog.open) {
      dialog.close();
    }
  }, [isModalOpen]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EventFormValues>({
    defaultValues: initialFormData,
    mode: 'onChange',
  });

  const handleDialogOpen = () => {
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleDialogClose = () => {
    setIsModalOpen(false);
    setEditingId(null);
    reset(initialFormData, { keepFieldsRef: true });
  };

  const handleEdit = (event: Event) => {
    setEditingId(event.id);
    const vals = {
      ...event,
      location: { ...event.location },
      date: toDateTimeLocal(new Date(event.date)),
    };
    reset(vals, { keepFieldsRef: true });
    setIsModalOpen(true);
  };

  // =========================================================================
  // TODO: CONEXION AL BACKEND - GET (Obtener eventos del organizador)

  // =========================================================================
  // TODO: CONEXION AL BACKEND - PUT (Actualizar evento)

  // =========================================================================
  // TODO: CONEXION AL BACKEND - POST (Crear nuevo evento)

  // =========================================================================
  // TODO: CONEXION AL BACKEND - DELETE (Eliminar evento)

  // eliminar evento
  const handleDelete = (id: string) => {
    // TODO: CONEXION AL BACKEND - DELETE /api/events/${id}
    if (!window.confirm('¿Seguro que querés eliminar este evento?')) return;
    setEvents((prev) => prev.filter((item) => item.id !== id));
  };

  // cálculo del porcentaje de ocupación
  const calculateOccupancy = (event: Event): number => {
    if (event.status === 'agotado' || event.availableTickets === 0) return 100;
    if (event.capacity <= 0) return 0;
    const sold = Math.max(0, event.capacity - event.availableTickets);
    return Math.min(100, Math.round((sold / event.capacity) * 100));
  };

  const onSubmit = (data: EventFormValues) => {
    const numericAvailableTickets = Number(data.availableTickets);
    const numericCapacity = Number(data.capacity);
    const numericPrice = Number(data.price);

    // =========================================================================
    // TODO: CONEXION AL BACKEND - POST (Crear nuevo evento)

    const newEvent: Event = {
      id: `evt-${crypto.randomUUID()}`,
      title: data.title.trim(),
      description: data.description.trim(),
      category: data.category,
      artist: data.artist.trim(),
      location: {
        name: data.location.name.trim(),
        address: data.location.address.trim(),
        city: data.location.city.trim(),
      },
      date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
      price: numericPrice,
      capacity: numericCapacity,
      availableTickets: numericAvailableTickets,
      status: numericAvailableTickets === 0 ? 'agotado' : 'disponible',
      imageUrl: data.imageUrl.trim(),
    };

    if (editingId) {
      setEvents((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...newEvent, id: editingId } : item,
        ),
      );
    } else {
      setEvents((prev) => [newEvent, ...prev]);
    }
    handleDialogClose();
  };

  const onError = (formErrors: unknown) => {
    console.log('Errores de validación:', formErrors);
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary selection:bg-mint-neon selection:text-bg-base">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold tracking-widest text-aqua-light uppercase">
              Panel de Gestión
            </span>
            <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
              Mis{' '}
              <span className="bg-linear-to-r from-violet-mid via-cyan-bright to-mint-neon bg-clip-text text-transparent">
                Eventos
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleDialogOpen}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-mint-neon px-6 py-3 text-sm font-bold text-bg-base shadow-lg shadow-mint-neon/25 transition-transform hover:scale-105 hover:bg-mint-soft"
          >
            <span className="text-lg leading-none">+</span>
            Crear Nuevo Evento
          </button>
        </div>

        {/* Tabla / Listado de Eventos */}
        <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-bg-surface shadow-2xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-subtle bg-bg-elevated/80 text-xs font-semibold tracking-wider text-text-muted uppercase">
              <tr>
                <th className="p-4 text-center">Evento</th>
                <th className="p-4">Título y Fecha</th>
                <th className="p-4">Categoría</th>
                <th className="p-4">Estado</th>
                <th className="p-4">Ocupación</th>
                <th className="p-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {events.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-text-muted">
                    No tenés eventos creados todavía.
                  </td>
                </tr>
              ) : (
                events.map((item) => {
                  const occupancy = calculateOccupancy(item);

                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-bg-elevated/40"
                    >
                      {/* Foto */}
                      <td className="p-4 text-center">
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="mx-auto h-14 w-24 rounded-xl border border-border-subtle object-cover"
                          />
                        )}
                      </td>

                      {/* Título y Fecha */}
                      <td className="p-4">
                        <div className="max-w-xs font-bold text-text-primary">
                          {item.title}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                          <span className="text-cyan-bright">
                            {formatEventDate(item.date)}
                          </span>
                          <span>·</span>
                          <span>{item.location.city}</span>
                        </div>
                      </td>

                      {/* Categoría */}
                      <td className="p-4 whitespace-nowrap">
                        <span className="rounded-lg border border-violet-mid/40 bg-violet-deep/25 px-2.5 py-1 text-xs font-semibold text-aqua-light">
                          {item.category}
                        </span>
                      </td>

                      {/* Estado (disponible/agotado) */}
                      <td className="p-4 whitespace-nowrap">
                        {item.status === 'disponible' ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-mint/40 bg-teal-mint/10 px-3 py-1 text-xs font-bold text-mint-neon capitalize">
                            <span className="h-1.5 w-1.5 rounded-full bg-mint-neon" />
                            disponible
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400 capitalize">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                            {item.status}
                          </span>
                        )}
                      </td>

                      {/* Porcentaje de ocupación */}
                      <td className="p-4 whitespace-nowrap">
                        <div className="w-32">
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span className="text-text-primary">{occupancy}%</span>
                            <span className="text-text-muted">
                              ({item.availableTickets} disp.)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-bg-base">
                            <div
                              className={`h-full rounded-full transition-all ${
                                occupancy >= 90
                                  ? 'bg-linear-to-r from-violet-mid to-mint-neon'
                                  : 'bg-linear-to-r from-indigo-blue to-cyan-bright'
                              }`}
                              style={{ width: `${occupancy}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Acciones: Editar y Eliminar */}
                      <td className="p-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            className="cursor-pointer rounded-lg border border-border-subtle bg-bg-elevated px-3 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-mint-neon hover:text-mint-neon"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="cursor-pointer rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/20"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal para crear un nuevo evento */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        className="m-auto w-full max-w-xl rounded-3xl border border-border-subtle bg-bg-surface p-0 text-text-primary shadow-2xl backdrop:bg-bg-base/80 backdrop:backdrop-blur-xs"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-mint-neon uppercase">
                {editingId ? 'Editar Evento' : 'Nuevo Evento'}
              </span>
              <h2 className="mt-1 text-2xl font-black text-text-primary">
                {editingId ? 'Editar Evento' : 'Crear Nuevo Evento'}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleDialogClose}
              aria-label="Cerrar modal"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-bg-elevated text-text-muted transition-colors hover:border-cyan-bright hover:text-text-primary"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit, onError)} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Título */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Título del Evento
                </label>
                <input
                  type="text"
                  placeholder="Ej. Noche de Rock en el Anfiteatro"
                  {...register('title', { required: 'El título es obligatorio' })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.title
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.title && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.title.message}
                  </span>
                )}
              </div>

              {/* Categoría */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Categoría
                </label>
                <select
                  className="w-full rounded-xl border border-border-subtle bg-bg-base p-2.5 text-sm text-text-primary focus:border-cyan-bright focus:outline-none"
                  {...register('category', { required: 'La categoría es obligatoria' })}
                >
                  <option value="Musica & Recitales">Musica &amp; Recitales</option>
                  <option value="Gastronomia & Ferias">Gastronomia &amp; Ferias</option>
                  <option value="Teatro & Stand Up">Teatro &amp; Stand Up</option>
                  <option value="Otros">Otros</option>
                </select>
              </div>

              {/* Artista */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Artista / Protagonista
                </label>
                <input
                  type="text"
                  placeholder="Ej. Los Pájaros Eléctricos"
                  {...register('artist', { required: 'El artista es obligatorio' })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.artist
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.artist && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.artist.message}
                  </span>
                )}
              </div>

              {/* Lugar */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Lugar (Venue)
                </label>
                <input
                  type="text"
                  placeholder="Ej. Anfiteatro Municipal"
                  {...register('location.name', { required: 'El lugar es obligatorio' })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.location?.name
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.location?.name && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.location.name.message}
                  </span>
                )}
              </div>

              {/* Dirección */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Dirección
                </label>
                <input
                  type="text"
                  placeholder="Ej. Av. Costanera 1200"
                  {...register('location.address', {
                    required: 'La dirección es obligatoria',
                  })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.location?.address
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.location?.address && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.location.address.message}
                  </span>
                )}
              </div>

              {/* Ciudad */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Ciudad
                </label>
                <input
                  type="text"
                  placeholder="Ej. Córdoba"
                  {...register('location.city', { required: 'La ciudad es obligatoria' })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.location?.city
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.location?.city && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.location.city.message}
                  </span>
                )}
              </div>

              {/* Fecha del Evento */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Fecha y Hora del Evento
                </label>
                <input
                  type="datetime-local"
                  {...register('date', {
                    required: 'La fecha del evento es obligatoria',
                  })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary focus:outline-none ${
                    errors.date
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.date && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.date.message}
                  </span>
                )}
              </div>

              {/* Precio */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Precio Entrada ($)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 15000"
                  {...register('price', {
                    required: 'El precio es obligatorio',
                    min: { value: 0, message: 'El precio no puede ser negativo' },
                  })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.price
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.price && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.price.message}
                  </span>
                )}
              </div>

              {/* Capacidad Total */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Capacidad Total
                </label>
                <input
                  type="number"
                  placeholder="Ej. 250"
                  {...register('capacity', {
                    required: 'La capacidad es obligatoria',
                    min: { value: 1, message: 'La capacidad debe ser mayor a 0' },
                  })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.capacity
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.capacity && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.capacity.message}
                  </span>
                )}
              </div>

              {/* Entradas Disponibles */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                  Entradas Disponibles
                </label>
                <input
                  type="number"
                  placeholder="Ej. 200"
                  {...register('availableTickets', {
                    required: 'Las entradas disponibles son obligatorias',
                    min: {
                      value: 0,
                      message: 'Las entradas disponibles no pueden ser negativas',
                    },
                    validate: (value, formValues) =>
                      Number(value) <= Number(formValues.capacity) ||
                      'Las entradas disponibles no pueden superar la capacidad',
                  })}
                  className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                    errors.availableTickets
                      ? 'border-red-500'
                      : 'border-border-subtle focus:border-cyan-bright'
                  }`}
                />
                {errors.availableTickets && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.availableTickets.message}
                  </span>
                )}
              </div>
            </div>

            {/* URL Imagen */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                URL de la Imagen
              </label>
              <input
                type="text"
                placeholder="https://picsum.photos/seed/eventhub-001/800/450"
                {...register('imageUrl', {
                  required: 'La URL de la imagen es obligatoria',
                  pattern: {
                    value: /^(https?:\/\/)/,
                    message: 'Ingrese una URL válida (http:// o https://)',
                  },
                })}
                className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                  errors.imageUrl
                    ? 'border-red-500'
                    : 'border-border-subtle focus:border-cyan-bright'
                }`}
              />
              {errors.imageUrl && (
                <span className="mt-1 block text-xs text-red-400">
                  {errors.imageUrl.message}
                </span>
              )}
            </div>

            {/* Descripción */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-text-muted uppercase">
                Descripción del Evento
              </label>
              <textarea
                rows={3}
                placeholder="Detalles del show, horarios de apertura, etc."
                {...register('description', {
                  required: 'La descripción es obligatoria',
                })}
                className={`w-full rounded-xl border bg-bg-base p-2.5 text-sm text-text-primary placeholder-text-muted/50 focus:outline-none ${
                  errors.description
                    ? 'border-red-500'
                    : 'border-border-subtle focus:border-cyan-bright'
                }`}
              />
              {errors.description && (
                <span className="mt-1 block text-xs text-red-400">
                  {errors.description.message}
                </span>
              )}
            </div>

            {/* Botones del Modal */}
            <div className="flex justify-end gap-3 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={handleDialogClose}
                className="cursor-pointer rounded-xl border border-border-subtle bg-bg-elevated px-5 py-2.5 text-sm font-semibold text-text-muted transition-colors hover:text-text-primary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-mint-neon px-6 py-2.5 text-sm font-bold text-bg-base shadow-lg shadow-mint-neon/20 transition-colors hover:bg-mint-soft"
              >
                {editingId ? 'Guardar Cambios' : 'Crear Evento'}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default Admin;