import type { Event } from "../types";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

interface EventCardProps {
  event: Event;
  actions?: ReactNode;
}

export function EventCard({ event, actions }: EventCardProps) {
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
    <article className="card group overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-b from-slate-800/95 to-slate-950/95 text-slate-100 shadow-xl shadow-black/30 ring-1 ring-white/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-300/80 hover:ring-2 hover:ring-violet-400/70 hover:shadow-[0_0_34px_rgba(124,58,237,0.48)]">
      <figure className="relative overflow-hidden">
        <img
          src={`${event.image}?auto=format&fit=crop&w=800&q=80`}
          alt={event.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="badge absolute bottom-4 left-4 border border-violet-300/30 bg-slate-950/80 font-semibold capitalize text-violet-200 shadow-lg backdrop-blur">
          {event.category}
        </span>
      </figure>

      <div className="card-body p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="card-title text-xl font-bold text-white">
            {event.title}
          </h2>
        </div>

        <div className="mt-2 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <p>
            <span className="font-semibold">Date:</span> {formattedDate}
          </p>

          <p>
            <span className="font-semibold">Location:</span> {event.location}
          </p>

          <p>
            <span className="font-semibold">Price:</span> {formattedPrice}
          </p>

          <p
            className={
              event.availableSpots === 0 ? "text-rose-400" : "text-emerald-300"
            }
          >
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
          {actions}
        </div>
      </div>
    </article>
  );
}
