export type EventCategory = 
| 'Musica & Recitales' 
| 'Gastronomia & Ferias'
| 'Teatro & Stand Up'
| 'Otros';

export type EventStatus = 'disponible' | 'agotado' | 'cancelado';

export interface Event {
    id: string;
    title: string;
    description: string;
    category: EventCategory;
    artist: string;
    location: string;
    date: string;
    price: number;
    capacity: number;
    availableTickets: number;
    status: EventStatus;
    image?: string;
}

export interface Sponsor {
  name: string
  category: string
}