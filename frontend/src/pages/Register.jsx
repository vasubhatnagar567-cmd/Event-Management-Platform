import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiCalendar,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      await register(form);

      toast.success(
        "Account created successfully! Welcome to EventFlow."
      );

      nav("/events");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Registration failed"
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

      {/* Register Section */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Brand Badge */}
          <div className="mb-8 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-5 py-2 text-sm font-bold text-indigo-300 transition hover:bg-indigo-500/20"
            >
              <FiCalendar className="text-indigo-400" />
              EventFlow
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Create Account
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Join EventFlow to discover and book live events.
            </p>
          </div>

          {/* Register Form */}
          <form
            onSubmit={submit}
            className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl"
          >
            {/* Full Name */}
            <label className="block space-y-1.5">
              <span className="flex items-center gap-2 text-sm font-bold text-slate-300">
                <FiUser className="text-indigo-400" />
                Full Name
              </span>

              <input
                className="input"
                type="text"
                placeholder="Vasu Bhatnagar"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />
            </label>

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
                minLength={6}
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
              />
            </label>

            {/* Confirm Password */}
            <label className="block space-y-1.5">
              <span className="flex items-center gap-2 text-sm font-bold text-slate-300">
                <FiLock className="text-indigo-400" />
                Confirm Password
              </span>

              <input
                className="input"
                type="password"
                placeholder="••••••••"
                required
                minLength={6}
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({
                    ...form,
                    confirmPassword: e.target.value,
                  })
                }
              />
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-4 w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

            {/* Login Link */}
            <div className="border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
              Already registered?{" "}
              <Link
                className="font-bold text-indigo-400 transition hover:text-indigo-300"
                to="/login"
              >
                Sign in to your account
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