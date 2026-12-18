export type EventCategory = 
| 'Musica & Recitales' 
| 'Gastronomia & Ferias'
| 'Teatro & Stand Up'
| 'Otros';

export interface EventLocation {
    name: string;
    address: string;
    city: string;
}

export type EventStatus = 'disponible' | 'agotado' | 'cancelado';

export interface Event {
    id: string;
    title: string;
    description: string;
    category: EventCategory;
    artist: string;
    location: EventLocation;
    date: string;
    price: number;
    capacity: number;
    availableTickets: number;
    status: EventStatus;
    imageUrl: string;
}

export interface Sponsor {
  name: string
  category: string
}