import type { Booking, Event } from "../types";
import { updateAvailableSpots } from "./events";

const API_URL = "http://localhost:3001";

export async function createBooking(
  event: Event,
  userId: string,
): Promise<Booking> {
  if (event.availableSpots <= 0) {
    throw new Error("This event is sold out");
  }

  const bookingsResponse = await fetch(`${API_URL}/bookings`);

  if (!bookingsResponse.ok) {
    throw new Error("Failed to check bookings");
  }

  const bookings: Booking[] = await bookingsResponse.json();

  const alreadyBooked = bookings.some(
    (booking) => booking.userId === userId && booking.eventId === event.id,
  );

  if (alreadyBooked) {
    throw new Error("You have already booked this event");
  }

  const bookingResponse = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      eventId: event.id,
      userId,
      createdAt: new Date().toISOString(),
    }),
  });

  if (!bookingResponse.ok) {
    throw new Error("Failed to create booking");
  }

  const booking: Booking = await bookingResponse.json();

  await updateAvailableSpots(event.id, event.availableSpots - 1);

  return booking;
}

export async function getUserBookings(userId: string): Promise<Booking[]> {
  const response = await fetch(`${API_URL}/bookings`);

  if (!response.ok) {
    throw new Error("Failed to load bookings");
  }

  const bookings: Booking[] = await response.json();

  return bookings.filter((booking) => booking.userId === userId);
}

export async function cancelBooking(
  booking: Booking,
  event: Event,
): Promise<void> {
  const response = await fetch(`${API_URL}/bookings/${booking.id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to cancel booking");
  }

  await updateAvailableSpots(event.id, event.availableSpots + 1);
}
