import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiUsers,
  FiDollarSign,
  FiPlusCircle,
  FiEdit3,
  FiEye,
} from "react-icons/fi";

import { eventService } from "../../services/eventService";
import { formatCurrency, formatDate } from "../../utils/formatDate";
import OrganizerSubNav from "../../components/OrganizerSubNav";
import Loader from "../../components/Loader";

export default function OrganizerDashboard() {
  const [events, setEvents] = useState([]);

  const [stats, setStats] = useState({
    totalEvents: 0,
    upcomingEvents: 0,
    totalTicketsSold: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [eventsResponse, dashboardResponse] = await Promise.all([
          eventService.mine(),
          eventService.dashboard(),
        ]);

        setEvents(eventsResponse.data.data.events || []);
        setStats(dashboardResponse.data.data.stats || {});
      } catch (error) {
        console.error("Failed to load organizer dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <Loader full />;
  }

  const statCards = [
    {
      title: "Total Events",
      value: stats.totalEvents || 0,
      icon: FiCalendar,
      color: "text-indigo-400",
    },
    {
      title: "Upcoming Events",
      value: stats.upcomingEvents || 0,
      icon: FiCalendar,
      color: "text-purple-400",
    },
    {
      title: "Tickets Sold",
      value: stats.totalTicketsSold || 0,
      icon: FiUsers,
      color: "text-emerald-400",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue || 0),
      icon: FiDollarSign,
      color: "text-amber-400",
    },
  ];

  return (
    <main className="min-h-screen space-y-8 py-8">
      {/* Header */}
      <section className="container-page">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="badge badge-indigo">
              Organizer Management
            </span>

            <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              Organizer Dashboard
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Monitor event metrics, track ticket sales, and manage upcoming
              schedules.
            </p>
          </div>

          <Link
            to="/organizer/events/new"
            className="btn-primary inline-flex items-center gap-2"
          >
            <FiPlusCircle size={18} />
            Create Event
          </Link>
        </div>
      </section>

      {/* Sub Navigation */}
      <section className="container-page">
        <OrganizerSubNav />
      </section>

      {/* Stats Cards */}
      <section className="container-page">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="glass-card p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {card.title}
                  </span>

                  <div
                    className={`rounded-xl bg-slate-900 p-2.5 ${card.color}`}
                  >
                    <Icon size={20} />
                  </div>
                </div>

                <p className="text-3xl font-black text-white">
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Events Overview */}
      <section className="container-page">
        <div className="glass-card p-6 space-y-4">
          <div className="flex flex-col gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-black text-white">
              Your Managed Events
            </h2>

            <Link
              to="/organizer/events"
              className="text-xs font-bold text-indigo-400 transition hover:text-indigo-300"
            >
              View All ({events.length})
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="space-y-3 py-12 text-center text-slate-400">
              <FiCalendar className="mx-auto text-4xl text-slate-600" />

              <p>You haven't created any events yet.</p>

              <Link
                to="/organizer/events/new"
                className="btn-primary inline-flex text-xs"
              >
                Create Your First Event
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3">Event Title</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Available Seats</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800/60">
                  {events.slice(0, 5).map((event) => (
                    <tr
                      key={event._id}
                      className="transition-colors hover:bg-slate-800/30"
                    >
                      <td className="max-w-220px truncate px-4 py-4 font-bold text-white">
                        {event.title}
                      </td>

                      <td className="px-4 py-4 text-slate-300">
                        {formatDate(event.date)}
                      </td>

                      <td className="px-4 py-4">
                        <span className="badge badge-emerald">
                          {event.availableSeats} / {event.totalCapacity}
                        </span>
                      </td>

                      <td className="px-4 py-4 font-semibold text-slate-200">
                        {formatCurrency(event.ticketPrice)}
                      </td>

                      <td className="px-4 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            className="btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs"
                            to={`/organizer/events/${event._id}/edit`}
                            title="Edit Event"
                          >
                            <FiEdit3 />
                            Edit
                          </Link>

                          <Link
                            className="btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs"
                            to={`/organizer/events/${event._id}/attendees`}
                            title="View Attendees"
                          >
                            <FiEye />
                            Attendees
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}