import { useEffect, useState } from "react";
import {
  FiUsers,
  FiBriefcase,
  FiCalendar,
  FiBookOpen,
  FiDollarSign,
  FiTrendingUp,
} from "react-icons/fi";

import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import { formatCurrency } from "../../utils/formatDate";
import AdminSubNav from "../../components/AdminSubNav";
import Loader from "../../components/Loader";

export default function AdminDashboard() {
  const toast = useToast();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((r) =>
        setStats(r.data.data.stats || {})
      )
      .catch((e) =>
        toast.error(
          e.response?.data?.message ||
            "Failed to load admin dashboard"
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

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      icon: FiUsers,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
    },
    {
      title: "Organizers",
      value: stats?.totalOrganizers || 0,
      icon: FiBriefcase,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
    {
      title: "Total Events",
      value: stats?.totalEvents || 0,
      icon: FiCalendar,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings || 0,
      icon: FiBookOpen,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      title: "Tickets Sold",
      value: stats?.totalTicketsSold || 0,
      icon: FiTrendingUp,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
    },
    {
      title: "Platform Revenue",
      value: formatCurrency(
        stats?.totalRevenue || 0
      ),
      icon: FiDollarSign,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
    },
  ];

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
            <FiTrendingUp />
            Platform Overview
          </span>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            System-wide performance statistics, user counts,
            and platform revenue metrics.
          </p>
        </div>

        {/* Admin Navigation */}
        <div className="mb-8">
          <AdminSubNav />
        </div>

        {/* Stats Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                {/* Card Top */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {card.title}
                  </span>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${card.border} ${card.bg} ${card.color}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>

                {/* Value */}
                <p className="mt-5 text-3xl font-black tracking-tight text-white">
                  {card.value}
                </p>

                {/* Bottom Indicator */}
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <FiTrendingUp className={card.color} />
                  Platform metric
                </div>
              </div>
            );
          })}
        </div>

        {/* Overview Footer */}
        <div className="mt-8 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <FiCalendar size={20} />
            </div>

            <div>
              <h3 className="font-bold text-white">
                EventFlow Platform Overview
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Monitor users, organizers, events, bookings,
                ticket sales, and overall platform revenue from
                one place.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}