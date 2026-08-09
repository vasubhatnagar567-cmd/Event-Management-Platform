import { Link } from "react-router-dom";
import { FiCalendar, FiMapPin, FiUsers, FiArrowRight } from "react-icons/fi";
import { formatCurrency, formatDate } from "../utils/formatDate";

const fallback = "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80";

export default function EventCard({ event }) {
  if (!event) return null;

  const isSoldOut = event.availableSeats <= 0;
  const isPast = new Date(event.date) < new Date();

  return (
    <article className="glass-card group overflow-hidden flex flex-col h-full relative">
      {/* Image Banner */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-900">
        <img
          src={event.image || fallback}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = fallback; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Category & Status Overlay */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="badge badge-indigo">{event.category}</span>
          {isSoldOut && <span className="badge badge-rose">Sold Out</span>}
          {isPast && !isSoldOut && <span className="badge badge-amber">Past Event</span>}
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-3 right-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 shadow-lg">
          <span className="gradient-text font-black text-lg">{formatCurrency(event.ticketPrice)}</span>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="line-clamp-1 text-xl font-black text-white group-hover:text-indigo-400 transition-colors">
            {event.title}
          </h3>

          <div className="mt-4 space-y-2.5 text-sm text-slate-400">
            <p className="flex items-center gap-2.5">
              <FiCalendar className="text-indigo-400 flex-shrink-0" />
              <span>{formatDate(event.date)} · {event.startTime || "10:00 AM"}</span>
            </p>
            <p className="flex items-center gap-2.5 line-clamp-1">
              <FiMapPin className="text-indigo-400 flex-shrink-0" />
              <span>{event.venue}, {event.city}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <FiUsers className="text-indigo-400 flex-shrink-0" />
              <span>
                <strong className={event.availableSeats < 10 ? "text-amber-400" : "text-emerald-400"}>
                  {event.availableSeats}
                </strong> / {event.totalCapacity} seats remaining
              </span>
            </p>
          </div>
        </div>

        {/* Action Link */}
        <Link
          to={`/events/${event._id}`}
          className="btn-primary mt-6 w-full group/btn"
        >
          View Details
          <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
