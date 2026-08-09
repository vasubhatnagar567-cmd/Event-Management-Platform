import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiMapPin,
  FiXCircle,
} from "react-icons/fi";

import { bookingService } from "../services/bookingService";
import { formatCurrency, formatDate } from "../utils/formatDate";
import Loader from "../components/Loader";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);
  const [message, setMessage] = useState("");

  const loadBookings = async () => {
    try {
      setLoading(true);

      const response = await bookingService.mine();

      setBookings(response.data.data.bookings || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to load bookings"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    setCancelling(bookingId);
    setMessage("");

    try {
      await bookingService.cancel(bookingId);

      setMessage("Booking cancelled successfully");

      await loadBookings();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to cancel booking"
      );
    } finally {
      setCancelling(null);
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

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      <section className="container-page relative z-10 py-10 lg:py-14">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-bold text-indigo-300">
            <FiCalendar />
            Ticket Management
          </span>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            My Bookings
          </h1>

          <p className="mt-2 text-slate-400">
            View and manage your event tickets.
          </p>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-6 rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-3 font-semibold text-indigo-300">
            {message}
          </div>
        )}

        {/* Empty State */}
        {bookings.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-12 text-center shadow-xl backdrop-blur-xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
              <FiCalendar size={30} />
            </div>

            <h2 className="mt-5 text-xl font-black text-white">
              No bookings yet
            </h2>

            <p className="mt-2 text-slate-400">
              Browse events and book your first ticket.
            </p>

            <Link
              to="/events"
              className="btn-primary mt-6 inline-flex px-6 py-3"
            >
              Browse Events
            </Link>
          </div>
        ) : (
          /* Booking List */
          <div className="space-y-5">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-xl"
              >
                <div className="grid md:grid-cols-[220px_1fr]">
                  {/* Event Image */}
                  <img
                    src={
                      booking.event?.image ||
                      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={booking.event?.title || "Event"}
                    className="h-48 w-full object-cover md:h-full"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  {/* Booking Details */}
                  <div className="p-6">
                    <div className="flex flex-col justify-between gap-4 md:flex-row">
                      <div>
                        <h2 className="text-2xl font-black text-white">
                          {booking.event?.title ||
                            "Event Unavailable"}
                        </h2>

                        <p className="mt-2 text-sm font-semibold text-slate-500">
                          Booking ID: {booking.bookingId}
                        </p>
                      </div>

                      {/* Status */}
                      <span
                        className={`h-fit rounded-full border px-4 py-2 text-sm font-bold ${
                          booking.status === "Confirmed"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-rose-500/20 bg-rose-500/10 text-rose-400"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    {/* Event Info */}
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {/* Date */}
                      <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-slate-950/60 p-4">
                        <FiCalendar className="text-xl text-indigo-400" />

                        <div>
                          <p className="text-xs font-bold text-slate-500">
                            Date
                          </p>

                          <p className="font-semibold text-slate-200">
                            {formatDate(booking.event?.date)}
                          </p>
                        </div>
                      </div>

                      {/* Venue */}
                      <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-slate-950/60 p-4">
                        <FiMapPin className="text-xl text-indigo-400" />

                        <div>
                          <p className="text-xs font-bold text-slate-500">
                            Venue
                          </p>

                          <p className="font-semibold text-slate-200">
                            {booking.event?.venue},{" "}
                            {booking.event?.city}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Booking Summary */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/5 bg-slate-950/60 p-4">
                      {/* Tickets */}
                      <div>
                        <p className="text-xs font-bold text-slate-500">
                          Tickets
                        </p>

                        <p className="mt-1 font-black text-white">
                          {booking.numberOfTickets}
                        </p>
                      </div>

                      {/* Total */}
                      <div>
                        <p className="text-xs font-bold text-slate-500">
                          Total Amount
                        </p>

                        <p className="mt-1 text-xl font-black text-indigo-400">
                          {formatCurrency(
                            booking.totalAmount
                          )}
                        </p>
                      </div>

                      {/* Cancel */}
                      {booking.status === "Confirmed" && (
                        <button
                          onClick={() =>
                            cancelBooking(booking._id)
                          }
                          disabled={
                            cancelling === booking._id
                          }
                          className="flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 font-bold text-rose-400 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <FiXCircle />

                          {cancelling === booking._id
                            ? "Cancelling..."
                            : "Cancel Booking"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}