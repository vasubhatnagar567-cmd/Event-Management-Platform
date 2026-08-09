import { Link } from "react-router-dom";
import { FiHome, FiAlertCircle } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      {/* 404 Content */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          {/* Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
            <FiAlertCircle size={30} />
          </div>

          {/* Error */}
          <div className="space-y-2">
            <span className="gradient-text block text-8xl font-black">
              404
            </span>

            <h1 className="text-3xl font-black text-white">
              Page Not Found
            </h1>

            <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-400">
              The page or event link you are looking for doesn't
              exist, was moved, or has expired.
            </p>
          </div>

          {/* Home Button */}
          <Link
            className="btn-primary mt-8 inline-flex items-center gap-2 px-6 py-3.5"
            to="/"
          >
            <FiHome size={18} />
            Return to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
