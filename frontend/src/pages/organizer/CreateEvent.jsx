import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCalendar, FiPlus } from "react-icons/fi";

import { eventService } from "../../services/eventService";
import { useToast } from "../../context/ToastContext";
import OrganizerSubNav from "../../components/OrganizerSubNav";
import EventForm from "../../components/EventForm";

export default function CreateEvent() {
  const toast = useToast();
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);

  const submit = async (body) => {
    setLoading(true);

    try {
      await eventService.create(body);

      toast.success("Event created successfully!");

      nav("/organizer/events");
    } catch (e) {
      toast.error(
        e.response?.data?.message ||
          "Unable to create event. Check form fields."
      );
    } finally {
      setLoading(false);
    }
  };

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
            <FiCalendar className="text-indigo-400" />
            Event Creation
          </span>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Create New Event
              </h1>

              <p className="mt-2 max-w-2xl text-slate-400">
                Publish a new event, set capacity limits,
                and start selling tickets.
              </p>
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 sm:flex">
              <FiPlus size={22} />
            </div>
          </div>
        </div>

        {/* Organizer Navigation */}
        <div className="mb-8">
          <OrganizerSubNav />
        </div>

        {/* Event Form */}
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-xl">
            <div className="border-b border-slate-800 px-6 py-5 sm:px-8">
              <h2 className="text-xl font-extrabold text-white">
                Event Details
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Fill in the information below to publish
                your event.
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <EventForm
                onSubmit={submit}
                submitting={loading}
                submitLabel="Publish Event"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
