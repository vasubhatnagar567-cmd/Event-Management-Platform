import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPlusCircle,
  FiEdit3,
  FiUsers,
  FiTrash2,
  FiCalendar,
  FiMapPin,
} from "react-icons/fi";

import { eventService } from "../../services/eventService";
import { useToast } from "../../context/ToastContext";
import { formatDate, formatCurrency } from "../../utils/formatDate";
import OrganizerSubNav from "../../components/OrganizerSubNav";
import ConfirmModal from "../../components/ConfirmModal";
import Loader from "../../components/Loader";

export default function OrganizerEvents() {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);

    eventService
      .mine()
      .then((r) => {
        setItems(r.data.data.events || []);
      })
      .catch((e) => {
        toast.error(
          e.response?.data?.message || "Failed to load events"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async () => {
    if (!selected) return;

    setDeleting(true);

    try {
      await eventService.remove(selected._id);

      toast.success("Event deleted successfully.");

      setSelected(null);
      load();
    } catch (e) {
      toast.error(
        e.response?.data?.message || "Event deletion failed"
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loader full />;
  }

  return (
    <main className="min-h-screen space-y-8 py-8">
      {/* Header */}
      <section className="container-page">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="badge badge-indigo">
              Event Catalog
            </span>

            <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              My Managed Events
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Full listing of your created events and attendee management.
            </p>
          </div>

          <Link
            className="btn-primary inline-flex items-center gap-2"
            to="/organizer/events/new"
          >
            <FiPlusCircle size={18} />
            Create New Event
          </Link>
        </div>
      </section>

      {/* Organizer Navigation */}
      <section className="container-page">
        <OrganizerSubNav />
      </section>

      {/* Events */}
      <section className="container-page">
        <div className="space-y-4">
          {items.length ? (
            items.map((event) => (
              <div
                key={event._id}
                className="glass-card flex flex-col gap-6 border border-slate-800 p-6 md:flex-row md:items-center md:justify-between"
              >
                {/* Event Information */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-black text-white">
                      {event.title}
                    </h3>

                    <span className="badge badge-indigo">
                      {event.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="text-indigo-400" />
                      {formatDate(event.date)}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <FiMapPin className="text-indigo-400" />
                      {event.city}, {event.venue}
                    </span>

                    <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                      <FiUsers />
                      {event.availableSeats} / {event.totalCapacity} seats
                      remaining
                    </span>

                    <span className="gradient-text font-black">
                      {formatCurrency(event.ticketPrice)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    className="btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs"
                    to={`/organizer/events/${event._id}/edit`}
                  >
                    <FiEdit3 />
                    Edit
                  </Link>

                  <Link
                    className="btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs"
                    to={`/organizer/events/${event._id}/attendees`}
                  >
                    <FiUsers />
                    Attendees
                  </Link>

                  <button
                    className="btn-danger inline-flex items-center gap-1.5 px-3 py-2 text-xs"
                    onClick={() => setSelected(event)}
                  >
                    <FiTrash2 />
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="glass-card space-y-3 p-12 text-center">
              <FiCalendar className="mx-auto text-4xl text-slate-600" />

              <h3 className="text-2xl font-black text-white">
                No Events Found
              </h3>

              <p className="text-sm text-slate-400">
                You haven't created any events yet.
              </p>

              <Link
                className="btn-primary inline-flex text-xs"
                to="/organizer/events/new"
              >
                Create Event Now
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Delete Confirmation */}
      {selected && (
        <ConfirmModal
          title="Delete Event?"
          message={`Are you sure you want to delete "${selected.title}"? Deletion is permanent.`}
          onCancel={() => setSelected(null)}
          onConfirm={remove}
          loading={deleting}
        />
      )}
    </main>
  );
}
