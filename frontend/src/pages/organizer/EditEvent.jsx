import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiCalendar, FiEdit3 } from "react-icons/fi";

import { eventService } from "../../services/eventService";
import { useToast } from "../../context/ToastContext";
import OrganizerSubNav from "../../components/OrganizerSubNav";
import EventForm from "../../components/EventForm";
import Loader from "../../components/Loader";

export default function EditEvent() {
  const { id } = useParams();
  const toast = useToast();
  const nav = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    eventService
      .get(id)
      .then((r) => {
        setEvent(r.data.data.event);
      })
      .catch((e) => {
        toast.error(
          e.response?.data?.message ||
            "Event not found"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const submit = async (body) => {
    setSubmitting(true);

    try {
      await eventService.update(id, body);

      toast.success("Event updated successfully!");

      nav("/organizer/events");
    } catch (e) {
      toast.error(
        e.response?.data?.message ||
          "Event update failed"
      );
    } finally {
      setSubmitting(false);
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
        <div className="container-page flex min-h-[60vh] items-center justify-center">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 px-8 py-12 text-center shadow-2xl backdrop-blur-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-400">
              <FiCalendar size={26} />
            </div>

            <h1 className="mt-5 text-2xl font-black text-white">
              Event Not Found
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              The event you're trying to edit does not
              exist or may have been removed.
            </p>

            <button
              onClick={() => nav("/organizer/events")}
              className="btn-primary mt-6"
            >
              Back to My Events
            </button>
          </div>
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
            <FiEdit3 className="text-indigo-400" />
            Event Settings
          </span>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Edit Event
              </h1>

              <p className="mt-2 max-w-2xl text-slate-400">
                Update event details, timing, venue, or
                total capacity.
              </p>
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-400 sm:flex">
              <FiEdit3 size={22} />
            </div>
          </div>
        </div>

        {/* Organizer Navigation */}
        <div className="mb-8">
          <OrganizerSubNav />
        </div>

        {/* Edit Form */}
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-xl">
            <div className="border-b border-slate-800 px-6 py-5 sm:px-8">
              <h2 className="text-xl font-extrabold text-white">
                Update Event Details
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Make your changes and save the updated
                event information.
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <EventForm
                initial={event}
                onSubmit={submit}
                submitting={submitting}
                submitLabel="Update Event"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
