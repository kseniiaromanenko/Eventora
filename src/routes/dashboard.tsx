import { SignInButton, useUser } from "@clerk/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useBookings } from "../hooks/useBookings";
import { useEvents } from "../hooks/useEvents";
import { EventCard } from "../components/EventCard";
import { useCancelBooking } from "../hooks/useCancelBooking";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user, isLoaded, isSignedIn } = useUser();
  const bookingsQuery = useBookings(user?.id);
  const eventsQuery = useEvents();
  const cancelMutation = useCancelBooking(user?.id ?? "");

  if (!isLoaded) {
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

        {cancelMutation.isError && (
          <div role="alert" className="alert alert-error mb-6">
            {cancelMutation.error instanceof Error
              ? cancelMutation.error.message
              : "Cancellation failed"}
          </div>
        )}
      </main>
    );
  }

  if (bookingsQuery.isPending || eventsQuery.isPending) {
    return (
      <main className="grid min-h-screen place-items-center">
        <span className="loading loading-spinner loading-lg text-indigo-600" />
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
    <main className="min-h-screen px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 rounded-[2rem] bg-gradient-to-r from-slate-900 to-indigo-900 p-8 text-white shadow-xl sm:p-10">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
            Personal area
          </span>
          <h1 className="mt-2 text-4xl font-black tracking-tight">
            My bookings
          </h1>
          <p className="mt-2 text-slate-300">
            Everything you are looking forward to, all in one place.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="rounded-3xl border border-white/20 bg-white p-12 text-center text-slate-900 shadow-2xl shadow-black/30">
            <span className="text-5xl">🎟️</span>
            <p className="mt-4 text-xl font-bold">You have no bookings yet.</p>
            <p className="mt-2 text-slate-500">
              Explore upcoming events and reserve your first place.
            </p>

            <Link
              to="/"
              className="btn mt-6 rounded-full border-0 bg-gradient-to-r from-indigo-600 to-violet-600 px-7 text-white"
            >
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

              const isCancelling =
                cancelMutation.isPending &&
                cancelMutation.variables.booking.id === booking.id;

              return (
                <EventCard
                  key={booking.id}
                  event={event}
                  actions={
                    <button
                      type="button"
                      className="btn btn-outline btn-error rounded-full"
                      disabled={cancelMutation.isPending}
                      onClick={() =>
                        cancelMutation.mutate({ booking, event })
                      }
                    >
                      {isCancelling ? "Cancelling..." : "Cancel booking"}
                    </button>
                  }
                />
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
