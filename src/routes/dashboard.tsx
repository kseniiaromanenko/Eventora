import { SignInButton, useUser } from "@clerk/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useBookings } from "../hooks/useBookings";
import { useEvents } from "../hooks/useEvents";
import { EventCard } from "../components/EventCard";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const bookingsQuery = useBookings(user?.id);
  const eventsQuery = useEvents();

  if (!isLoaded || bookingsQuery.isPending || eventsQuery.isPending) {
    return (
      <main className="grid min-h-screen place-items-center">
        <span className="loading loading-spinner loading-lg" />
      </main>
    );
  }

  if (!isSignedIn) {
    return (
      <main className="grid min-h-screen place-items-center">
        <div className="text-center">
          <p className="mb-4">Please sign in to view your bookings.</p>

          <SignInButton mode="modal">
            <button type="button" className="btn btn-primary">
              Sign in
            </button>
          </SignInButton>
        </div>
      </main>
    );
  }

  if (bookingsQuery.isError || eventsQuery.isError) {
    return (
      <main className="grid min-h-screen place-items-center">
        <div role="alert" className="alert alert-error">
          Failed to load your bookings.
        </div>
      </main>
    );
  }

  const bookings = bookingsQuery.data;
  const events = eventsQuery.data;

  return (
    <main className="min-h-screen bg-base-200 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">My bookings</h1>

        {bookings.length === 0 ? (
          <div className="mt-8 text-center">
            <p>You have no bookings yet.</p>

            <Link to="/" className="btn btn-primary mt-4">
              Browse events
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {bookings.map((booking) => {
              const event = events.find(
                (event) => event.id === booking.eventId,
              );

              if (!event) {
                return null;
              }

              return <EventCard key={booking.id} event={event} />;
            })}
          </div>
        )}
      </div>
    </main>
  );
}
