export type EventCategory = 
| 'Musica & Recitales' 
| 'Gastronomia & Ferias'
| 'Teatro & Stand Up'
| 'Otros';

export type EventStatus = 'disponible' | 'agotado' | 'cancelado';

export interface Event {
    _id: string;
    title: string;
    description?: string;
    category: string;
    location: string;
    date: string;
    price: number;
    capacity: number;
    availableTickets: number;
    isActive: boolean;
    image?: string;
}

export interface Sponsor {
  name: string
  category: string
  logo?: string
}