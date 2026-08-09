import { FiCalendar, FiHeart } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800/80 bg-slate-950/80 text-slate-400">
      <div className="container-page py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <FiCalendar size={20} />
            </div>
            <div>
              <span className="text-lg font-black text-white">EventFlow</span>
              <p className="text-xs text-slate-500">Premium Event Management & Ticketing Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a href="/events" className="hover:text-indigo-400 transition-colors">Browse Events</a>
            <a href="/login" className="hover:text-indigo-400 transition-colors">Sign In</a>
            <a href="/register" className="hover:text-indigo-400 transition-colors">Register</a>
          </div>

          <div className="text-xs text-slate-500 text-center md:text-right">
            <p>© {new Date().getFullYear()} EventFlow Inc. All rights reserved.</p>
            <p className="mt-1 flex items-center justify-center md:justify-end gap-1">
              Built with <FiHeart className="text-rose-500 fill-rose-500" size={12} /> for extraordinary experiences.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
