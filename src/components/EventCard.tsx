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
    <article className="card group overflow-hidden rounded-3xl border border-white/80 bg-white shadow-lg shadow-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-200/60">
      <figure className="relative overflow-hidden">
        <img
          src={`${event.image}?auto=format&fit=crop&w=800&q=80`}
          alt={event.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="badge absolute bottom-4 left-4 border-0 bg-white/90 font-semibold capitalize text-indigo-700 shadow backdrop-blur">
          {event.category}
        </span>
      </figure>

      <div className="card-body p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="card-title text-xl font-bold text-slate-900">
            {event.title}
          </h2>
        </div>

        <p className="line-clamp-3 text-slate-600">{event.description}</p>

        <div className="mt-2 space-y-2 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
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
            className="btn rounded-full border-0 bg-gradient-to-r from-indigo-600 to-violet-600 px-6 text-white shadow-md shadow-indigo-200 hover:from-indigo-700 hover:to-violet-700"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
