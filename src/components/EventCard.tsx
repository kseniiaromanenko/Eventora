import type { Event } from "../types";
import { Link } from "@tanstack/react-router";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const formattedDate = new Date(event.date).toLocaleString("de-DE", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const formattedPrice =
    event.price === 0
      ? "Free"
      : new Intl.NumberFormat("de-DE", {
          style: "currency",
          currency: "EUR",
        }).format(event.price);

  return (
    <article className="card bg-base-100 shadow-sm transition hover:shadow-lg">
      <figure>
        <img
          src={`${event.image}?auto=format&fit=crop&w=800&q=80`}
          alt={event.title}
          className="h-52 w-full object-cover"
        />
      </figure>

      <div className="card-body">
        <div className="flex items-start justify-between gap-4">
          <h2 className="card-title">{event.title}</h2>

          <span className="badge badge-outline capitalize">
            {event.category}
          </span>
        </div>

        <p className="line-clamp-3">{event.description}</p>

        <div className="mt-2 space-y-1 text-sm">
          <p>
            <span className="font-semibold">Date:</span> {formattedDate}
          </p>

          <p>
            <span className="font-semibold">Location:</span> {event.location}
          </p>

          <p>
            <span className="font-semibold">Price:</span> {formattedPrice}
          </p>

          <p className={event.availableSpots === 0 ? "text-error" : ""}>
            <span className="font-semibold">Available:</span>{" "}
            {event.availableSpots} places
          </p>
        </div>

        <div className="card-actions mt-4 justify-end">
          <Link
            to="/events/$eventId"
            params={{ eventId: event.id }}
            className="btn btn-primary"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
