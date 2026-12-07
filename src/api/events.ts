import type { Event } from "../types";

const API_URL = "http://localhost:3001";

export async function getEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/events`);

  if (!response.ok) {
    throw new Error("Failed to load events");
  }

  return response.json();
}

export async function getEventById(eventId: string): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${eventId}`);

  if (!response.ok) {
    throw new Error("Event not found");
  }

  return response.json();
}

export async function updateAvailableSpots(
  eventId: string,
  availableSpots: number,
): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${eventId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      availableSpots,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update available places");
  }

  return response.json();
}
