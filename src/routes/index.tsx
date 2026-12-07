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
    <main className="min-h-screen bg-base-200 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary">Events</h1>

          <p className="mt-2 text-base-content/70">
            Discover upcoming events and book your place.
          </p>
        </div>
        <div className="mb-8 grid gap-4 rounded-box bg-base-100 p-4 shadow-sm md:grid-cols-3">
          <label className="form-control">
            <span className="label-text mb-2">Search</span>

            <input
              ref={searchInputRef}
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search events..."
              className="input input-bordered w-full"
            />
          </label>

          <label className="form-control">
            <span className="label-text mb-2">Category</span>

            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as CategoryFilter)
              }
              className="select select-bordered w-full"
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
              className="select select-bordered w-full"
            >
              <option value="date">Date</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>

        {visibleEvents.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-box bg-base-100 p-8">
            <p>No events match your search.</p>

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
