import { useEffect, useState } from "react";
import {
  FiSearch,
  FiMapPin,
  FiCalendar,
  FiFilter,
  FiRefreshCw,
} from "react-icons/fi";
import { eventService } from "../services/eventService";
import EventCard from "../components/EventCard";
import Loader from "../components/Loader";

const categories = [
  "All",
  "Technology",
  "Music",
  "Sports",
  "Business",
  "Education",
  "Entertainment",
  "Workshop",
  "Other",
];

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pages: 1,
  });

  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    city: "",
    date: "",
    sort: "date",
    order: "asc",
    page: 1,
  });

  const load = () => {
    setLoading(true);
    setError("");

    eventService
      .list(filters)
      .then((r) => {
        setEvents(r.data.data.events || []);

        if (r.data.data.pagination) {
          setPagination(r.data.data.pagination);
        }
      })
      .catch((e) => {
        setError(
          e.response?.data?.message || "Unable to load events"
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [
    filters.category,
    filters.sort,
    filters.order,
    filters.date,
    filters.page,
  ]);

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "All",
      city: "",
      date: "",
      sort: "date",
      order: "asc",
      page: 1,
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        {/* Background Glow */}
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="absolute top-20 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="container-page relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-bold text-indigo-300">
              Explore Experience
            </span>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
              Find Your Next{" "}
              <span className="gradient-text">Event.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Filter through upcoming events by category, city, date, or
              title to discover moments that matter.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-page space-y-8 pb-16">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() =>
                setFilters({
                  ...filters,
                  category: c,
                  page: 1,
                })
              }
              className={`whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                filters.category === c
                  ? "border-indigo-500/50 bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "border-white/10 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="grid items-end gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur-xl md:grid-cols-4 lg:grid-cols-6">
          {/* Search */}
          <div className="space-y-1.5 md:col-span-2">
            <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
              <FiSearch />
              Search Title / Description
            </span>

            <input
              className="input"
              placeholder="Search keywords..."
              value={filters.search}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  search: e.target.value,
                })
              }
              onKeyDown={(e) => e.key === "Enter" && load()}
            />
          </div>

          {/* City */}
          <div className="space-y-1.5">
            <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
              <FiMapPin />
              City
            </span>

            <input
              className="input"
              placeholder="City name..."
              value={filters.city}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  city: e.target.value,
                })
              }
              onKeyDown={(e) => e.key === "Enter" && load()}
            />
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
              <FiCalendar />
              Date
            </span>

            <input
              className="input"
              type="date"
              value={filters.date}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  date: e.target.value,
                  page: 1,
                })
              }
            />
          </div>

          {/* Sort */}
          <div className="space-y-1.5">
            <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
              <FiFilter />
              Sort By
            </span>

            <select
              className="input"
              value={filters.sort}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  sort: e.target.value,
                  page: 1,
                })
              }
            >
              <option value="date">Event Date</option>
              <option value="price">Ticket Price</option>
              <option value="title">Alphabetical</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              className="btn-primary flex-1 py-3"
              onClick={load}
            >
              Apply
            </button>

            <button
              className="btn-secondary p-3"
              onClick={resetFilters}
              title="Reset Filters"
            >
              <FiRefreshCw />
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-4">
            <p className="text-sm font-semibold text-rose-400">
              {error}
            </p>
          </div>
        )}

        {/* Events Grid */}
        {loading ? (
          <Loader full />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.length ? (
              events.map((e) => (
                <EventCard key={e._id} event={e} />
              ))
            ) : (
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-12 text-center shadow-xl md:col-span-3">
                <h3 className="text-2xl font-black text-white">
                  No Events Found
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Try expanding your search query or changing category
                  filters.
                </p>

                <button
                  className="btn-secondary mt-5"
                  onClick={resetFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            <button
              disabled={filters.page <= 1}
              onClick={() =>
                setFilters({
                  ...filters,
                  page: filters.page - 1,
                })
              }
              className="btn-secondary text-xs disabled:opacity-30"
            >
              Previous
            </button>

            <span className="px-3 text-xs font-bold text-slate-400">
              Page {pagination.page} of {pagination.pages}
            </span>

            <button
              disabled={filters.page >= pagination.pages}
              onClick={() =>
                setFilters({
                  ...filters,
                  page: filters.page + 1,
                })
              }
              className="btn-secondary text-xs disabled:opacity-30"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}