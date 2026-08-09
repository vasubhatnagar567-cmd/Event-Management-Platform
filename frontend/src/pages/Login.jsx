import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiCalendar } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const nav = useNavigate();
  const loc = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const r = await login(form.email, form.password);

      const role = r.data.user.role;

      toast.success(`Welcome back, ${r.data.user.name}!`);

      nav(
        loc.state?.from ||
          (role === "admin"
            ? "/admin"
            : role === "organizer"
            ? "/organizer"
            : "/events")
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl" />
      </div>

      {/* Login Section */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Brand Badge */}
          <div className="mb-8 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-5 py-2 text-sm font-bold text-indigo-300 transition hover:bg-indigo-500/20"
            >
              <FiCalendar className="text-indigo-400" />
              Eventify
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Welcome Back
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Sign in to manage your bookings and events.
            </p>
          </div>

          {/* Login Form */}
          <form
            onSubmit={submit}
            className="space-y-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl"
          >
            {/* Email */}
            <label className="block space-y-1.5">
              <span className="flex items-center gap-2 text-sm font-bold text-slate-300">
                <FiMail className="text-indigo-400" />
                Email Address
              </span>

              <input
                className="input"
                type="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />
            </label>

            {/* Password */}
            <label className="block space-y-1.5">
              <span className="flex items-center gap-2 text-sm font-bold text-slate-300">
                <FiLock className="text-indigo-400" />
                Password
              </span>

              <input
                className="input"
                type="password"
                placeholder="••••••••"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
              />
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-2 w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

            {/* Register */}
            <div className="border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
              Don't have an account?{" "}
              <Link
                className="font-bold text-indigo-400 transition hover:text-indigo-300"
                to="/register"
              >
                Create one for free
              </Link>
            </div>
          </form>

          {/* Back Home */}
          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-slate-500 transition hover:text-slate-300"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}