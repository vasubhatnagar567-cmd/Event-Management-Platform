import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiShield,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { useEffect, useState } from "react";
import { eventService } from "../services/eventService";
import EventCard from "../components/EventCard";
import Loader from "../components/Loader";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventService
      .list({ limit: 6 })
      .then((r) => setEvents(r.data.data.events || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const features = [
    {
      title: "Instant Ticket Booking",
      desc: "Seamless seat reservation with real-time atomic database seat allocation.",
      icon: FiZap,
    },
    {
      title: "Verified Organizers",
      desc: "Role-based security ensuring verified event management and transparent attendee tracking.",
      icon: FiShield,
    },
    {
      title: "Digital QR Passes",
      desc: "Instantly view and print digital event passes for smooth venue entry.",
      icon: FiCheckCircle,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        {/* Glow backdrop */}
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute top-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="container-page relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Hero Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-slate-900/70 px-4 py-2 text-xs font-bold text-indigo-300">
              <FiTrendingUp className="text-indigo-400" />
              Next-Gen Event Ticketing Platform
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
              Discover & Experience
              <br className="hidden sm:inline" />
              <span className="gradient-text">
                Unforgettable Events.
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-lg leading-relaxed text-slate-300 lg:mx-0">
              Find top tech conferences, live music nights, startup summits,
              and hands-on workshops. Book your tickets seamlessly in seconds.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
              <Link
                to="/events"
                className="btn-primary flex items-center gap-2 px-8 py-4 text-base"
              >
                Explore Events
                <FiArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="btn-secondary px-8 py-4 text-base"
              >
                Create Account
              </Link>
            </div>

            {/* Stats */}
            <div className="mx-auto grid max-w-lg grid-cols-3 gap-6 border-t border-slate-800/80 pt-8 lg:mx-0">
              <div>
                <span className="text-2xl font-black text-white md:text-3xl">
                  100+
                </span>
                <span className="mt-1 block text-xs font-semibold text-slate-400">
                  Curated Events
                </span>
              </div>

              <div>
                <span className="text-2xl font-black text-white md:text-3xl">
                  50k+
                </span>
                <span className="mt-1 block text-xs font-semibold text-slate-400">
                  Tickets Sold
                </span>
              </div>

              <div>
                <span className="text-2xl font-black text-white md:text-3xl">
                  99.9%
                </span>
                <span className="mt-1 block text-xs font-semibold text-slate-400">
                  Satisfaction
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-2xl backdrop-blur-xl">
              <img
                className="h-380px w-full rounded-2xl object-cover sm:h-440px"
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff62?auto=format&fit=crop&w=1200&q=85"
                alt="Live Event Experience"
              />

              <div className="absolute inset-x-8 bottom-8 rounded-2xl border border-white/15 bg-slate-900/80 p-5 backdrop-blur-xl">
                <span className="badge badge-emerald">
                  Live Booking Open
                </span>

                <h3 className="mt-1 text-lg font-black text-white">
                  Future Tech & AI Summit 2026
                </h3>

                <p className="mt-1 flex items-center gap-2 text-xs text-slate-300">
                  <FiCalendar className="text-indigo-400" />
                  Noida Convention Center
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-page py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;

            return (
              <div
                key={f.title}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-8 shadow-xl backdrop-blur-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-600/20 text-indigo-400">
                  <Icon size={24} />
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-white">
                  {f.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Events */}
      <section className="container-page space-y-8 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="badge badge-indigo">
              Handpicked Selection
            </span>

            <h2 className="mt-2 text-3xl font-black text-white">
              Upcoming Events
            </h2>
          </div>

          <Link
            to="/events"
            className="flex items-center gap-1 text-sm font-bold text-indigo-400 transition hover:text-indigo-300"
          >
            View All Events
            <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : events.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 6).map((e) => (
              <EventCard key={e._id} event={e} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-10 text-center">
            <p className="text-slate-400">
              No upcoming events available.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}