import { useEffect, useState } from "react";
import {
  FiMail,
  FiUsers,
  FiCalendar,
  FiArrowLeft,
} from "react-icons/fi";
import { Link, useParams } from "react-router-dom";

import { eventService } from "../../services/eventService";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/formatDate";
import OrganizerSubNav from "../../components/OrganizerSubNav";
import Loader from "../../components/Loader";

export default function EventAttendees() {
  const { id } = useParams();
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventService
      .attendees(id)
      .then((r) =>
        setItems(r.data.data.bookings || [])
      )
      .catch((e) =>
        toast.error(
          e.response?.data?.message ||
            "Failed to load attendees"
        )
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container-page flex min-h-[60vh] items-center justify-center">
          <Loader />
        </div>
      </main>
    );
  }

  const totalTickets = items.reduce(
    (acc, curr) =>
      acc + (curr.numberOfTickets || 0),
    0
  );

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
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-bold text-indigo-300">
                <FiUsers className="text-indigo-400" />
                Attendee Roster
              </span>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Confirmed Attendees
              </h1>

              <p className="mt-2 max-w-2xl text-slate-400">
                List of registered ticket holders for
                this event.
              </p>
            </div>

            {/* Ticket Counter */}
            <div className="flex w-fit items-center gap-3 rounded-2xl border border-indigo-500/20 bg-slate-900/80 px-5 py-3 shadow-lg backdrop-blur-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <FiUsers />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Confirmed
                </p>

                <p className="text-sm font-extrabold text-white">
                  {totalTickets} Total Tickets
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <Link
          to="/organizer/events"
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition-colors hover:text-indigo-400"
        >
          <FiArrowLeft />
          Back to My Events
        </Link>

        {/* Organizer Navigation */}
        <div className="mb-8">
          <OrganizerSubNav />
        </div>

        {/* Attendees Table */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-xl">
          {/* Card Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
              <FiMail size={20} />
            </div>

            <div>
              <h2 className="font-extrabold text-white">
                Registered Ticket Holders
              </h2>

              <p className="text-xs text-slate-500">
                {items.length} booking
                {items.length !== 1 ? "s" : ""} confirmed
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-800px text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-4">
                    Attendee Name
                  </th>

                  <th className="px-4 py-4">
                    Email
                  </th>

                  <th className="px-4 py-4">
                    Tickets Booked
                  </th>

                  <th className="px-4 py-4">
                    Booking Ref ID
                  </th>

                  <th className="px-4 py-4">
                    Booking Date
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800/60">
                {items.length ? (
                  items.map((booking) => (
                    <tr
                      key={booking._id}
                      className="transition-colors hover:bg-slate-800/30"
                    >
                      {/* Attendee */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 font-bold text-indigo-400">
                            {booking.user?.name
                              ?.charAt(0)
                              ?.toUpperCase() || "A"}
                          </div>

                          <span className="font-bold text-white">
                            {booking.user?.name ||
                              "Anonymous User"}
                          </span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-4 py-4 text-slate-300">
                        {booking.user?.email || "—"}
                      </td>

                      {/* Tickets */}
                      <td className="px-4 py-4">
                        <span className="badge badge-emerald">
                          {booking.numberOfTickets}{" "}
                          Ticket
                          {booking.numberOfTickets !== 1
                            ? "s"
                            : ""}
                        </span>
                      </td>

                      {/* Booking ID */}
                      <td className="px-4 py-4 font-mono text-xs font-bold text-indigo-400">
                        {booking.bookingId}
                      </td>

                      {/* Booking Date */}
                      <td className="px-4 py-4 text-xs text-slate-400">
                        {formatDate(
                          booking.bookingDate ||
                            booking.createdAt
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                        <FiCalendar size={26} />
                      </div>

                      <h3 className="mt-4 text-lg font-black text-white">
                        No Confirmed Attendees
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        No tickets have been booked for
                        this event yet.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}