import { createFileRoute } from "@tanstack/react-router";
import { EventCard } from "../components/EventCard";
import { useEvents } from "../hooks/useEvents";
import { useRef, useState } from "react";
import type { CategoryFilter, SortOption } from "../types";

export const Route = createFileRoute("/")({
  component: EventsPage,
});

function EventsPage() {
  const { data: events, isPending, isError, error } = useEvents();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("date");

  const searchInputRef = useRef<HTMLInputElement>(null);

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
        <div role="alert" className="alert alert-error max-w-xl">
          <span>
            {error instanceof Error ? error.message : "Something went wrong"}
          </span>
        </div>
      </main>
    );
  }

  const visibleEvents = [...events]
    .filter((event) =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .filter((event) => category === "all" || event.category === category)
    .sort((firstEvent, secondEvent) => {
      if (sortBy === "price-low") {
        return firstEvent.price - secondEvent.price;
      }

      if (sortBy === "price-high") {
        return secondEvent.price - firstEvent.price;
      }

      return (
        new Date(firstEvent.date).getTime() -
        new Date(secondEvent.date).getTime()
      );
    });

  return (
    <main className="min-h-screen px-4 pb-16 pt-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <section
          className="relative mb-8 overflow-hidden rounded-[2rem] border border-violet-400/25 bg-cover bg-center px-6 py-12 text-white shadow-[0_0_45px_rgba(124,58,237,0.2)] sm:px-12 sm:py-16"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-indigo-950/90 to-violet-950/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />
          <div className="absolute -right-16 -top-20 size-72 rounded-full bg-violet-500/25 blur-3xl" />
          <div className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-indigo-400/15 blur-3xl" />
          <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-fuchsia-500/10 to-transparent" />
          <div className="relative max-w-2xl">
            <span className="mb-4 inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
              Find your next experience
            </span>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Events worth remembering.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-indigo-50 sm:text-xl">
              Discover conferences, workshops and meetups. Find your event and
              book your place in just a few clicks.
            </p>
          </div>
        </section>

        <div className="mb-10 grid gap-4 rounded-3xl border border-violet-400/20 bg-slate-900/80 p-5 text-slate-100 shadow-2xl shadow-black/30 backdrop-blur-xl md:grid-cols-3">
          <label className="form-control">
            <span className="label-text mb-2 text-slate-300">Search</span>

            <input
              ref={searchInputRef}
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search events..."
              className="input input-bordered w-full rounded-xl border-white/10 bg-white/5 text-slate-100 placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-2 text-slate-300">Category</span>

            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as CategoryFilter)
              }
              className="select select-bordered w-full rounded-xl border-white/10 bg-slate-800 text-slate-100 focus:border-violet-400 focus:outline-none"
            >
              <option value="all">All categories</option>
              <option value="conference">Conference</option>
              <option value="workshop">Workshop</option>
              <option value="seminar">Seminar</option>
              <option value="networking">Networking</option>
            </select>
          </label>

          <label className="form-control">
            <span className="label-text mb-2 text-slate-300">Sort by</span>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="select select-bordered w-full rounded-xl border-white/10 bg-slate-800 text-slate-100 focus:border-violet-400 focus:outline-none"
            >
              <option value="date">Date</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>

        {visibleEvents.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/15 bg-white p-12 text-center text-slate-900 shadow-2xl shadow-black/30">
            <span className="text-5xl">🔎</span>
            <p className="text-lg font-semibold">No events match your search.</p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm("");
                setCategory("all");
                setSortBy("date");
                searchInputRef.current?.focus();
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <section
            aria-label="Available events"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {visibleEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
