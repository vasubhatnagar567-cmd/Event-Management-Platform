import { useEffect, useState } from "react";
import {
  FiBookOpen,
  FiCalendar,
} from "react-icons/fi";
import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import {
  formatCurrency,
  formatDate,
} from "../../utils/formatDate";
import AdminSubNav from "../../components/AdminSubNav";
import Loader from "../../components/Loader";

export default function AdminBookings() {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/bookings")
      .then((r) =>
        setItems(r.data.data.bookings || [])
      )
      .catch((e) =>
        toast.error(
          e.response?.data?.message ||
            "Failed to load bookings"
        )
      )
      .finally(() => setLoading(false));
  }, []);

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
            <FiBookOpen />
            Platform Transactions
          </span>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            All System Bookings
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            Comprehensive audit trail of all ticket purchases
            and reservations.
          </p>
        </div>

        {/* Admin Navigation */}
        <div className="mb-8">
          <AdminSubNav />
        </div>

        {/* Bookings Table */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-xl">
          {/* Table Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
              <FiCalendar size={20} />
            </div>

            <div>
              <h2 className="font-extrabold text-white">
                Booking Transactions
              </h2>

              <p className="text-xs text-slate-500">
                {items.length} transaction
                {items.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-900px text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-4">
                    Booking Ref ID
                  </th>

                  <th className="px-4 py-4">
                    User Email
                  </th>

                  <th className="px-4 py-4">
                    Event Title
                  </th>

                  <th className="px-4 py-4">
                    Tickets
                  </th>

                  <th className="px-4 py-4">
                    Total Amount
                  </th>

                  <th className="px-4 py-4">
                    Status
                  </th>

                  <th className="px-4 py-4">
                    Booking Date
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800/60">
                {items.length > 0 ? (
                  items.map((b) => (
                    <tr
                      key={b._id}
                      className="transition-colors hover:bg-slate-800/30"
                    >
                      {/* Booking ID */}
                      <td className="px-4 py-4">
                        <span className="font-mono text-xs font-bold text-indigo-400">
                          {b.bookingId}
                        </span>
                      </td>

                      {/* User */}
                      <td className="px-4 py-4 text-slate-300">
                        {b.user?.email || "Deleted User"}
                      </td>

                      {/* Event */}
                      <td className="max-w-220px truncate px-4 py-4 font-bold text-white">
                        {b.event?.title || "Removed Event"}
                      </td>

                      {/* Tickets */}
                      <td className="px-4 py-4">
                        <span className="badge badge-indigo">
                          {b.numberOfTickets} Ticket(s)
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="px-4 py-4">
                        <span className="gradient-text font-black">
                          {formatCurrency(b.totalAmount)}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <span
                          className={
                            b.status === "Confirmed"
                              ? "badge badge-emerald"
                              : "badge badge-rose"
                          }
                        >
                          {b.status}
                        </span>
                      </td>

                      {/* Booking Date */}
                      <td className="px-4 py-4 text-xs text-slate-400">
                        {formatDate(
                          b.bookingDate || b.createdAt
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                        <FiBookOpen size={26} />
                      </div>

                      <h3 className="mt-4 text-lg font-black text-white">
                        No Bookings Found
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        There are no booking transactions
                        available yet.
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