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
        <section className="relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-700 via-violet-600 to-fuchsia-500 px-6 py-12 text-white shadow-2xl shadow-indigo-200 sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-20 size-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-pink-300/20 blur-3xl" />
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

        <div className="mb-10 grid gap-4 rounded-3xl border border-white/80 bg-white/85 p-5 shadow-xl shadow-slate-200/70 backdrop-blur md:grid-cols-3">
          <label className="form-control">
            <span className="label-text mb-2">Search</span>

            <input
              ref={searchInputRef}
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search events..."
              className="input input-bordered w-full rounded-xl border-slate-200 bg-slate-50 focus:border-indigo-400 focus:outline-none"
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-2">Category</span>

            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as CategoryFilter)
              }
              className="select select-bordered w-full rounded-xl border-slate-200 bg-slate-50 focus:border-indigo-400 focus:outline-none"
            >
              <option value="all">All categories</option>
              <option value="conference">Conference</option>
              <option value="workshop">Workshop</option>
              <option value="seminar">Seminar</option>
              <option value="networking">Networking</option>
            </select>
          </label>

          <label className="form-control">
            <span className="label-text mb-2">Sort by</span>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="select select-bordered w-full rounded-xl border-slate-200 bg-slate-50 focus:border-indigo-400 focus:outline-none"
            >
              <option value="date">Date</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>

        {visibleEvents.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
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
