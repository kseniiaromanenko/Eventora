import { createFileRoute, Link } from "@tanstack/react-router";
import { useEvent } from "../../hooks/useEvent";
import { SignInButton, useUser } from "@clerk/react";
import { useBookEvent } from "../../hooks/useBookEvent";

export const Route = createFileRoute("/events/$eventId")({
  component: EventDetailsPage,
});

function EventDetailsPage() {
  const { eventId } = Route.useParams();
  const { data: event, isPending, isError, error } = useEvent(eventId);
  const { user, isSignedIn } = useUser();
  const bookingMutation = useBookEvent();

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

  return (
    <main className="min-h-screen bg-base-200 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="btn btn-ghost mb-6">
          ← Back to events
        </Link>

        <div className="card bg-base-100 p-8 shadow">
          <h1 className="text-3xl font-bold">Event details</h1>

          <p className="mt-4">
            Selected event ID: <span className="font-bold">{eventId}</span>
          </p>
          <article className="card overflow-hidden bg-base-100 shadow">
            <figure>
              <img
                src={`${event.image}?auto=format&fit=crop&w=1200&q=80`}
                alt={event.title}
                className="h-80 w-full object-cover"
              />
            </figure>

            <div className="card-body">
              <span className="badge badge-outline capitalize">
                {event.category}
              </span>

              <h1 className="text-4xl font-bold">{event.title}</h1>

              <p>{event.description}</p>

              <div className="mt-4 space-y-2">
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

                <p>
                  <strong>Available places:</strong> {event.availableSpots}
                </p>
              </div>

              <div className="card-actions mt-6 justify-end">
                {!isSignedIn ? (
                  <SignInButton mode="modal">
                    <button type="button" className="btn btn-primary">
                      Sign in to book
                    </button>
                  </SignInButton>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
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
                      : event.availableSpots === 0
                        ? "Sold out"
                        : "Book event"}
                  </button>
                )}
                {bookingMutation.isSuccess && (
                  <div role="alert" className="alert alert-success mt-4">
                    Booking created successfully.
                  </div>
                )}

                {bookingMutation.isError && (
                  <div role="alert" className="alert alert-error mt-4">
                    {bookingMutation.error instanceof Error
                      ? bookingMutation.error.message
                      : "Booking failed"}
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
