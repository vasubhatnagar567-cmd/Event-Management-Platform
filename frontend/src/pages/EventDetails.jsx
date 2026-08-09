import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiCheckCircle,
  FiArrowLeft,
} from "react-icons/fi";
import { eventService } from "../services/eventService";
import { bookingService } from "../services/bookingService";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency, formatDate } from "../utils/formatDate";
import BookingModal from "../components/BookingModal";
import Loader from "../components/Loader";

const fallback =
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85";

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  const load = async () => {
    try {
      setLoading(true);

      const response = await eventService.get(id);
      setEvent(response.data.data.event);
    } catch (error) {
      toast.error("Event not found or invalid URL");
      setEvent(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const book = async (qty) => {
    setBooking(true);

    try {
      await bookingService.create({
        eventId: id,
        numberOfTickets: qty,
      });

      toast.success(
        `Successfully booked ${qty} ticket(s)! Check My Tickets page.`
      );

      setModal(false);

      await load();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Booking failed. Please try again."
      );
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container-page flex min-h-[60vh] items-center justify-center">
          <Loader />
        </div>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container-page flex min-h-[70vh] items-center justify-center">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
              <FiCalendar size={28} />
            </div>

            <h2 className="mt-5 text-3xl font-black text-white">
              Event Not Found
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              The event you are looking for does not exist or has been
              removed.
            </p>

            <button
              onClick={() => navigate("/events")}
              className="btn-primary mt-6 inline-flex items-center gap-2 px-6 py-3"
            >
              <FiArrowLeft />
              Back to Events List
            </button>
          </div>
        </div>
      </main>
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isUpcoming = new Date(event.date) >= today;

  const canBook =
    event.availableSeats > 0 &&
    isUpcoming &&
    event.status !== "Cancelled";

  const seatPercentage =
    event.totalCapacity > 0
      ? Math.round(
          (event.availableSeats / event.totalCapacity) * 100
        )
      : 0;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      {/* Page Content */}
      <section className="container-page relative z-10 py-10 lg:py-14">
        {/* Back Link */}
        <button
          onClick={() => navigate("/events")}
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition hover:text-white"
        >
          <FiArrowLeft />
          Back to all events
        </button>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl backdrop-blur-xl">
          {/* Banner */}
          <div className="relative h-72 w-full overflow-hidden bg-slate-950 sm:h-96">
            <img
              src={event.image || fallback}
              alt={event.title}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.src = fallback;
              }}
            />

            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent" />

            {/* Badges */}
            <div className="absolute left-6 top-6 flex flex-wrap items-center gap-3">
              <span className="badge badge-indigo text-sm">
                {event.category}
              </span>

              {event.status === "Cancelled" && (
                <span className="badge badge-rose">
                  Event Cancelled
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-3">
              {/* Left Column */}
              <div className="space-y-6 lg:col-span-2">
                <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                  {event.title}
                </h1>

                {/* Event Meta */}
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2 text-slate-300">
                    <FiCalendar className="text-indigo-400" />
                    {formatDate(event.date)}
                  </span>

                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2 text-slate-300">
                    <FiClock className="text-indigo-400" />
                    {event.startTime} - {event.endTime}
                  </span>

                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2 text-slate-300">
                    <FiMapPin className="text-indigo-400" />
                    {event.city}
                  </span>
                </div>

                {/* Description */}
                <div className="space-y-3 border-t border-slate-800/80 pt-6">
                  <h3 className="text-lg font-extrabold text-white">
                    About This Event
                  </h3>

                  <p className="whitespace-pre-line text-base leading-relaxed text-slate-300">
                    {event.description}
                  </p>
                </div>

                {/* Venue */}
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                  <h4 className="flex items-center gap-2 font-extrabold text-white">
                    <FiMapPin className="text-indigo-400" />
                    Venue Information
                  </h4>

                  <p className="mt-3 text-sm font-semibold text-slate-200">
                    {event.venue}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {event.address}, {event.city}
                  </p>
                </div>
              </div>

              {/* Right Booking Column */}
              <div className="space-y-6">
                <div className="relative overflow-hidden rounded-2xl border border-indigo-500/30 bg-slate-950/80 p-6 shadow-xl sm:p-8">
                  {/* Price */}
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Ticket Price
                    </span>

                    <div className="gradient-text text-4xl font-black">
                      {formatCurrency(event.ticketPrice)}
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="mt-6 space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400">
                        Seat Availability
                      </span>

                      <span
                        className={
                          event.availableSeats < 10
                            ? "text-amber-400"
                            : "text-emerald-400"
                        }
                      >
                        {event.availableSeats} /{" "}
                        {event.totalCapacity} left
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full transition-all duration-500 ${
                          seatPercentage < 20
                            ? "bg-amber-500"
                            : "bg-linear-to-r from-indigo-500 to-purple-500"
                        }`}
                        style={{
                          width: `${Math.max(
                            0,
                            Math.min(100, seatPercentage)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Booking Button */}
                  <div className="mt-6">
                    {canBook ? (
                      user?.role === "user" ? (
                        <button
                          className="btn-primary w-full py-4 text-base"
                          onClick={() => setModal(true)}
                          disabled={booking}
                        >
                          {booking
                            ? "Processing..."
                            : "Book Tickets Now"}
                        </button>
                      ) : !user ? (
                        <button
                          className="btn-primary w-full py-4 text-base"
                          onClick={() => navigate("/login")}
                        >
                          Login to Book Tickets
                        </button>
                      ) : (
                        <div className="rounded-xl bg-slate-900 p-4 text-center text-xs text-slate-400">
                          You are logged in as{" "}
                          <strong className="text-white">
                            {user.role}
                          </strong>
                          . Switch to a User account to book
                          tickets.
                        </div>
                      )
                    ) : (
                      <button
                        disabled
                        className="btn-secondary w-full cursor-not-allowed py-4 text-base opacity-60"
                      >
                        {event.status === "Cancelled"
                          ? "Event Cancelled"
                          : event.availableSeats <= 0
                          ? "Sold Out"
                          : "Event Ended"}
                      </button>
                    )}
                  </div>

                  {/* Guarantee */}
                  <div className="flex items-center justify-center gap-2 pt-5 text-xs text-slate-500">
                    <FiCheckCircle className="text-emerald-400" />
                    Guaranteed Seat Reservation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        {modal && (
          <BookingModal
            event={event}
            onClose={() => setModal(false)}
            onConfirm={book}
            loading={booking}
          />
        )}
      </section>
    </main>
  );
}