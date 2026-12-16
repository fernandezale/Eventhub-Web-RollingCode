import { use, useEffect, useRef, useState, type FC } from 'react';
import { placeholderEvents } from '../data/PlaceholderEvents';
import type { Event } from '../types/event';
import { formatEventDate } from '../utils/eventFormatters';

interface AdminEvent extends Event {
  totalCapacity: number;
}

const Admin: FC = () => {
  
  const [events, setEvents] = useState<AdminEvent[]>(() =>
    placeholderEvents.map((evt) => {
      // Simulamos una capacidad total mayor al stock actual para visualizar distintos % de ocupaciom
      const simulatedCapacity = evt.stock > 0 ? evt.stock + 50 : 200;
      return {
        ...evt,
        totalCapacity: simulatedCapacity,
      };
    })
  );

  // Estado para controlar la apertura del modal de creacion de evento
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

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

  const handleDialogOpen = () => {
    setIsModalOpen(true);
  }
  const handleDialogClose = () => {
    setIsModalOpen(false);
  }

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
    setEvents((prev) => prev.filter((item) => item.id !== id));
  };

  // calculo del porcentaje de ocupacion
  const calculateOccupancy = (event: AdminEvent): number => {
    if (event.status === 'agotado' || event.stock === 0) return 100;
    if (event.totalCapacity <= 0) return 0;
    const sold = Math.max(0, event.totalCapacity - event.stock);
    return Math.min(100, Math.round((sold / event.totalCapacity) * 100));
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
                  <td colSpan={7} className="p-10 text-center text-text-muted">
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
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="mx-auto h-14 w-24 rounded-xl border border-border-subtle object-cover"
                        />
                      </td>

                      {/* Titulo y Fecha */}
                      <td className="p-4">
                        <div className="max-w-xs font-bold text-text-primary">
                          {item.title}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                          <span className="text-cyan-bright">{formatEventDate(item.startDate, item.endDate)}</span>
                          <span>·</span>
                          <span>{item.location.city}</span>
                        </div>
                      </td>

                      {/* Categoria */}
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

                      {/* Porcentaje de ocupacion */}
                      <td className="p-4 whitespace-nowrap">
                        <div className="w-32">
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span className="text-text-primary">{occupancy}%</span>
                            <span className="text-text-muted">
                              ({item.stock} disp.)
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
                            onClick={() => {}}
                            className="cursor-pointer rounded-lg border border-border-subtle bg-bg-elevated px-3 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-mint-neon hover:text-mint-neon"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}//Solo cambia el estado local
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
      <dialog ref={dialogRef} onClose={handleDialogClose} className="m-auto w-full max-w-xl rounded-3xl border border-border-subtle bg-bg-surface p-0 text-text-primary shadow-2xl backdrop:bg-bg-base/80 backdrop:backdrop-blur-xs">
              <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <div>
                <span className="text-xs font-bold tracking-widest text-mint-neon uppercase">
                  Nuevo Evento
                </span>
                <h2 className="mt-1 text-2xl font-black text-text-primary">
                  Crear Nuevo Evento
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

            <div className="py-8 text-sm text-text-muted">
              formulario
            </div>

            <div className="flex justify-end gap-3 border-t border-border-subtle pt-4">
              
            </div>
          </div>
      </dialog>
    </div>
  );
};

export default Admin;
