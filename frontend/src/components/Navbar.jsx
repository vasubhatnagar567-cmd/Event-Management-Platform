import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiCalendar,
  FiLogOut,
  FiMenu,
  FiUser,
  FiX,
  FiShield,
  FiBriefcase,
} from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Home" },
    { to: "/events", label: "Browse Events" },
  ];
  if (user) links.push({ to: "/bookings", label: "My Tickets" });

  const signOut = async () => {
    await logout();
    toast.info("Logged out successfully");
    navigate("/");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-slate-800/80">
      <div className="container-page flex h-20 items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 text-2xl font-black text-white group">
          <div className="relative flex items-center justify-center p-2.5 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <FiCalendar size={22} />
          </div>
          <span className="tracking-tight">
            Event<span className="gradient-text">Flow</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-bold transition-colors ${
                  isActive ? "text-indigo-400 font-extrabold" : "text-slate-300 hover:text-indigo-400"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {/* Role Badges / Links */}
          {user?.role === "organizer" && (
            <NavLink
              to="/organizer"
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`
              }
            >
              <FiBriefcase size={14} /> Organizer Portal
            </NavLink>
          )}

          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`
              }
            >
              <FiShield size={14} /> Admin Portal
            </NavLink>
          )}

          {/* User Controls */}
          {user ? (
            <div className="flex items-center gap-4 pl-4 border-l border-slate-800">
              <NavLink
                to="/profile"
                className="flex items-center gap-2 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all"
                title="Profile Settings"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <span className="text-sm font-semibold max-w-[100px] truncate">{user.name}</span>
              </NavLink>
              <button
                onClick={signOut}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
                title="Logout"
              >
                <FiLogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-bold text-slate-300 hover:text-white px-4 py-2">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary">
                Get Started
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          className="p-2 text-slate-300 hover:text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 p-6 md:hidden">
          <div className="container-page flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                onClick={() => setOpen(false)}
                to={l.to}
                className="text-lg font-bold text-slate-200 hover:text-indigo-400"
              >
                {l.label}
              </Link>
            ))}
            {user?.role === "organizer" && (
              <Link
                onClick={() => setOpen(false)}
                to="/organizer"
                className="text-lg font-bold text-purple-400"
              >
                Organizer Portal
              </Link>
            )}
            {user?.role === "admin" && (
              <Link
                onClick={() => setOpen(false)}
                to="/admin"
                className="text-lg font-bold text-amber-400"
              >
                Admin Portal
              </Link>
            )}
            {user ? (
              <div className="flex flex-col gap-3 pt-4 border-t border-slate-800">
                <Link
                  onClick={() => setOpen(false)}
                  to="/profile"
                  className="flex items-center gap-2 text-slate-300 font-semibold"
                >
                  <FiUser /> Profile ({user.name})
                </Link>
                <button
                  className="flex items-center gap-2 text-rose-400 font-semibold text-left"
                  onClick={signOut}
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 pt-4 border-t border-slate-800">
                <Link onClick={() => setOpen(false)} to="/login" className="btn-secondary text-center">
                  Sign In
                </Link>
                <Link onClick={() => setOpen(false)} to="/register" className="btn-primary text-center">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
