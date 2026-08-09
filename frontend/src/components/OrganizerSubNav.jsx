import { NavLink } from "react-router-dom";
import { FiPieChart, FiList, FiPlusCircle } from "react-icons/fi";

export default function OrganizerSubNav() {
  const tabs = [
    { to: "/organizer", label: "Dashboard", icon: FiPieChart, end: true },
    { to: "/organizer/events", label: "My Events", icon: FiList },
    { to: "/organizer/events/new", label: "Create Event", icon: FiPlusCircle },
  ];

  return (
    <div className="mb-8 border-b border-slate-800 pb-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-lg shadow-indigo-500/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`
              }
            >
              <Icon size={18} />
              {tab.label}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
