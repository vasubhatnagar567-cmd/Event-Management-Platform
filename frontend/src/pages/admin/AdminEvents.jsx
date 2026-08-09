import { useEffect, useState } from "react";
import {
  FiCalendar,
  FiTrash2,
  FiShield,
} from "react-icons/fi";

import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import {
  formatDate,
  formatCurrency,
} from "../../utils/formatDate";
import AdminSubNav from "../../components/AdminSubNav";
import ConfirmModal from "../../components/ConfirmModal";
import Loader from "../../components/Loader";

export default function AdminEvents() {
  const toast = useToast();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);

    api
      .get("/admin/events")
      .then((r) =>
        setEvents(r.data.data.events || [])
      )
      .catch((e) =>
        toast.error(
          e.response?.data?.message ||
            "Failed to load events"
        )
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async () => {
    if (!selected) return;

    setDeleting(true);

    try {
      await api.delete(
        `/admin/events/${selected._id}`
      );

      toast.success("Event deleted by admin.");

      setSelected(null);

      load();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Event deletion failed"
      );
    } finally {
      setDeleting(false);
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
            <FiShield />
            Platform Moderation
          </span>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Manage All Events
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            Audit, inspect, or delete any event registered
            on the platform.
          </p>
        </div>

        {/* Admin Navigation */}
        <div className="mb-8">
          <AdminSubNav />
        </div>

        {/* Events Table */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-xl">
          {/* Table Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
              <FiCalendar size={20} />
            </div>

            <div>
              <h2 className="font-extrabold text-white">
                Platform Events
              </h2>

              <p className="text-xs text-slate-500">
                {events.length} event
                {events.length !== 1 ? "s" : ""} registered
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-900px text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-4">
                    Event Title
                  </th>

                  <th className="px-4 py-4">
                    Organizer
                  </th>

                  <th className="px-4 py-4">
                    Date
                  </th>

                  <th className="px-4 py-4">
                    Seats
                  </th>

                  <th className="px-4 py-4">
                    Price
                  </th>

                  <th className="px-4 py-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800/60">
                {events.length > 0 ? (
                  events.map((event) => (
                    <tr
                      key={event._id}
                      className="transition-colors hover:bg-slate-800/30"
                    >
                      {/* Event Title */}
                      <td className="max-w-240px px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                            <FiCalendar size={17} />
                          </div>

                          <span className="truncate font-bold text-white">
                            {event.title}
                          </span>
                        </div>
                      </td>

                      {/* Organizer */}
                      <td className="px-4 py-4 text-slate-300">
                        {event.organizer?.name ||
                          "Deleted Organizer"}
                      </td>

                      {/* Date */}
                      <td className="px-4 py-4 text-xs text-slate-400">
                        {formatDate(event.date)}
                      </td>

                      {/* Seats */}
                      <td className="px-4 py-4">
                        <span className="badge badge-indigo">
                          {event.availableSeats}/
                          {event.totalCapacity}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-4 font-semibold text-slate-200">
                        {formatCurrency(
                          event.ticketPrice
                        )}
                      </td>

                      {/* Action */}
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          className="btn-danger inline-flex items-center gap-2 px-3 py-1.5 text-xs"
                          onClick={() =>
                            setSelected(event)
                          }
                        >
                          <FiTrash2 />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                        <FiCalendar size={26} />
                      </div>

                      <h3 className="mt-4 text-lg font-black text-white">
                        No Events Found
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        There are currently no events
                        registered on the platform.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation */}
        {selected && (
          <ConfirmModal
            title="Admin Delete Event?"
            message={`Are you sure you want to delete "${selected.title}"? Associated bookings will also be removed.`}
            onCancel={() => setSelected(null)}
            onConfirm={handleDelete}
            loading={deleting}
          />
        )}
      </section>
    </main>
  );
}