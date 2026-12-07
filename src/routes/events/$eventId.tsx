import { createFileRoute, Link } from "@tanstack/react-router";
import { useEvent } from "../../hooks/useEvent";
import { SignInButton, useUser } from "@clerk/react";
import { useBookEvent } from "../../hooks/useBookEvent";
import { useBookings } from "../../hooks/useBookings";
import { useCancelBooking } from "../../hooks/useCancelBooking";

export const Route = createFileRoute("/events/$eventId")({
  component: EventDetailsPage,
});

function EventDetailsPage() {
  const { eventId } = Route.useParams();
  const { data: event, isPending, isError, error } = useEvent(eventId);
  const { user, isSignedIn } = useUser();
  const bookingMutation = useBookEvent();
  const bookingsQuery = useBookings(user?.id);
  const cancelMutation = useCancelBooking(user?.id ?? "");

  if (isPending) {
    return (
      <main className="grid min-h-screen place-items-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </main>
    );
  }
  if (isError) {
    return (
      <main className="grid min-h-screen place-items-center p-6">
        <div className="flex max-w-xl flex-col items-center gap-6">
          <div role="alert" className="alert alert-error">
            <span>
              {error instanceof Error ? error.message : "Something went wrong"}
            </span>
          </div>

          <Link to="/" className="btn btn-primary">
            Browse other events
          </Link>
        </div>
      </main>
    );
  }

  const userBooking = bookingsQuery.data?.find(
    (booking) => booking.eventId === event.id,
  );

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="btn btn-ghost mb-6 rounded-full text-indigo-700"
        >
          ← Back to events
        </Link>

        <article className="card overflow-hidden rounded-[2rem] border border-violet-400/30 bg-gradient-to-b from-slate-800/95 to-slate-950/95 text-slate-100 shadow-[0_0_45px_rgba(124,58,237,0.28)] backdrop-blur">
            <figure className="relative">
              <img
                src={`${event.image}?auto=format&fit=crop&w=1200&q=80`}
                alt={event.title}
                className="h-72 w-full object-cover sm:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="badge absolute bottom-6 left-6 border border-violet-300/30 bg-slate-950/80 font-semibold capitalize text-violet-200 backdrop-blur">
                {event.category}
              </span>
            </figure>

            <div className="card-body gap-5 p-6 sm:p-10">
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
                {event.title}
              </h1>

              <p className="text-lg leading-relaxed text-slate-300">
                {event.description}
              </p>

              <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-300 sm:grid-cols-2">
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(event.date).toLocaleString("de-DE")}
                </p>

                <p>
                  <strong>Location:</strong> {event.location}
                </p>

                <p>
                  <strong>Price:</strong>{" "}
                  {event.price === 0 ? "Free" : `${event.price} €`}
                </p>

                <p
                  className={
                    event.availableSpots === 0
                      ? "text-rose-400"
                      : "text-emerald-300"
                  }
                >
                  <strong>Available places:</strong> {event.availableSpots}
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-6">
                <div className="flex justify-end">
                {!isSignedIn ? (
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      className="btn rounded-full border-0 bg-gradient-to-r from-indigo-600 to-violet-600 px-7 text-white"
                    >
                      Sign in to book
                    </button>
                  </SignInButton>
                ) : bookingsQuery.isPending ? (
                  <button type="button" className="btn rounded-full" disabled>
                    Checking booking...
                  </button>
                ) : userBooking ? (
                  <button
                    type="button"
                    className="btn btn-outline btn-error rounded-full px-7"
                    disabled={cancelMutation.isPending}
                    onClick={() =>
                      cancelMutation.mutate({
                        booking: userBooking,
                        event,
                      })
                    }
                  >
                    {cancelMutation.isPending
                      ? "Cancelling..."
                      : "Cancel booking"}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn rounded-full border-0 bg-gradient-to-r from-indigo-600 to-violet-600 px-7 text-white shadow-lg shadow-indigo-200"
                    disabled={
                      event.availableSpots === 0 ||
                      bookingMutation.isPending ||
                      bookingMutation.isSuccess
                    }
                    onClick={() =>
                      bookingMutation.mutate({
                        event,
                        userId: user.id,
                      })
                    }
                  >
                    {bookingMutation.isPending
                      ? "Booking..."
                      : bookingMutation.isSuccess
                        ? "Booked successfully"
                      : event.availableSpots === 0
                        ? "Sold out"
                        : "Book event"}
                  </button>
                )}
                </div>

                {bookingMutation.isSuccess && (
                  <div
                    role="alert"
                    className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-emerald-800"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-500 font-bold text-white">
                      ✓
                    </span>
                    <div>
                      <p className="font-bold">Booking confirmed</p>
                      <p className="text-sm text-emerald-700">
                        You can find this event in your dashboard.
                      </p>
                    </div>
                  </div>
                )}

                {bookingMutation.isError && (
                  <div
                    role="alert"
                    className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-rose-800"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-rose-500 font-bold text-white">
                      !
                    </span>
                    <div>
                      <p className="font-bold">Booking not available</p>
                      <p className="text-sm text-rose-700">
                        {bookingMutation.error instanceof Error
                          ? bookingMutation.error.message
                          : "Booking failed"}
                      </p>
                    </div>
                  </div>
                )}

                {cancelMutation.isSuccess && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-violet-300/30 bg-violet-500/10 px-5 py-4 text-violet-200"
                  >
                    Booking cancelled successfully.
                  </div>
                )}

                {cancelMutation.isError && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-300/30 bg-rose-500/10 px-5 py-4 text-rose-200"
                  >
                    {cancelMutation.error instanceof Error
                      ? cancelMutation.error.message
                      : "Cancellation failed"}
                  </div>
                )}
              </div>
            </div>
        </article>
      </div>
    </main>
  );
}
