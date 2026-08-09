import { useState } from "react";
import {
  FiUser,
  FiLock,
  FiShield,
} from "react-icons/fi";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const toast = useToast();

  const [name, setName] = useState(user?.name || "");

  const [pw, setPw] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPw, setChangingPw] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    setSavingProfile(true);

    try {
      const r = await api.put("/users/profile", {
        name: name.trim(),
      });

      setUser(r.data.data.user);

      localStorage.setItem(
        "eventflow_user",
        JSON.stringify(r.data.data.user)
      );

      toast.success("Profile updated successfully!");
    } catch (e) {
      toast.error(
        e.response?.data?.message ||
          "Profile update failed"
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const changePw = async (e) => {
    e.preventDefault();

    if (pw.newPassword !== pw.confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }

    setChangingPw(true);

    try {
      await api.put("/users/change-password", pw);

      setPw({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      toast.success("Password changed successfully!");
    } catch (e) {
      toast.error(
        e.response?.data?.message ||
          "Password change failed"
      );
    } finally {
      setChangingPw(false);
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
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-bold text-indigo-300">
            <FiUser />
            Account Settings
          </span>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Your Profile
          </h1>

          <p className="mt-2 text-slate-400">
            Manage your personal details and security preferences.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Profile Card */}
          <form
            className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl"
            onSubmit={saveProfile}
          >
            {/* Card Header */}
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-600/20 text-indigo-400">
                <FiUser size={22} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Personal Information
                </h2>

                <p className="text-xs text-slate-400">
                  Update your public display name
                </p>
              </div>
            </div>

            {/* Name */}
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-slate-300">
                Full Name
              </span>

              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            {/* Email */}
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-slate-300">
                Email Address (Read-only)
              </span>

              <input
                className="input cursor-not-allowed opacity-60"
                disabled
                value={user?.email || ""}
              />
            </label>

            {/* Role */}
            <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
              <span>Account Role:</span>

              <span className="badge badge-emerald flex items-center gap-1">
                <FiShield />
                {user?.role?.toUpperCase()}
              </span>
            </div>

            {/* Save */}
            <button
              type="submit"
              disabled={savingProfile}
              className="btn-primary w-full py-3 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingProfile ? "Saving..." : "Save Changes"}
            </button>
          </form>

          {/* Password Card */}
          <form
            className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl"
            onSubmit={changePw}
          >
            {/* Card Header */}
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-600/20 text-purple-400">
                <FiLock size={22} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Security & Password
                </h2>

                <p className="text-xs text-slate-400">
                  Update your account authentication credentials
                </p>
              </div>
            </div>

            {/* Current Password */}
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-slate-300">
                Current Password
              </span>

              <input
                className="input"
                type="password"
                required
                placeholder="••••••••"
                value={pw.currentPassword}
                onChange={(e) =>
                  setPw({
                    ...pw,
                    currentPassword: e.target.value,
                  })
                }
              />
            </label>

            {/* New Password */}
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-slate-300">
                New Password
              </span>

              <input
                className="input"
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={pw.newPassword}
                onChange={(e) =>
                  setPw({
                    ...pw,
                    newPassword: e.target.value,
                  })
                }
              />
            </label>

            {/* Confirm Password */}
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-slate-300">
                Confirm New Password
              </span>

              <input
                className="input"
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={pw.confirmPassword}
                onChange={(e) =>
                  setPw({
                    ...pw,
                    confirmPassword: e.target.value,
                  })
                }
              />
            </label>

            {/* Update Password */}
            <button
              type="submit"
              disabled={changingPw}
              className="btn-primary w-full py-3 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {changingPw
                ? "Updating..."
                : "Update Password"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}