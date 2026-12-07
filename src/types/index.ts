export type EventCategory =
  "conference" | "workshop" | "seminar" | "networking";

export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  location: string;
  category: EventCategory;
  price: number;
  maxParticipants: number;
  availableSpots: number;
}

export interface Booking {
  id: string;
  eventId: string;
  userId: string;
  createdAt: string;
}

export type CategoryFilter = "all" | EventCategory;

export type SortOption = "date" | "price-low" | "price-high";
