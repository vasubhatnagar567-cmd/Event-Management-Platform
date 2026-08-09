import { useEffect, useState } from "react";
import {
  FiUsers,
  FiTrash2,
  FiShield,
} from "react-icons/fi";

import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/formatDate";
import AdminSubNav from "../../components/AdminSubNav";
import ConfirmModal from "../../components/ConfirmModal";
import Loader from "../../components/Loader";

export default function AdminUsers() {
  const toast = useToast();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);

    api
      .get("/admin/users")
      .then((r) =>
        setUsers(r.data.data.users || [])
      )
      .catch((e) =>
        toast.error(
          e.response?.data?.message ||
            "Failed to load users"
        )
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleRoleChange = async (user, e) => {
    const newRole = e.target.value;

    try {
      await api.put(
        `/admin/users/${user._id}/role`,
        { role: newRole }
      );

      toast.success(
        `Role updated for ${user.name}`
      );

      load();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to change user role"
      );
    }
  };

  const handleDelete = async () => {
    if (!selected) return;

    setDeleting(true);

    try {
      await api.delete(
        `/admin/users/${selected._id}`
      );

      toast.success(
        `User ${selected.name} deleted successfully.`
      );

      setSelected(null);

      load();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to delete user"
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container-page flex min-h-[60vh] items-center justify-center">
          <Loader />
        </div>
      </main>
    );
  }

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
            <FiShield />
            User Governance
          </span>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Manage Platform Users
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            View user accounts, promote or demote roles,
            and manage platform access.
          </p>
        </div>

        {/* Admin Navigation */}
        <div className="mb-8">
          <AdminSubNav />
        </div>

        {/* Users Table */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-xl">
          {/* Table Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
              <FiUsers size={20} />
            </div>

            <div>
              <h2 className="font-extrabold text-white">
                Platform Users
              </h2>

              <p className="text-xs text-slate-500">
                {users.length} user
                {users.length !== 1 ? "s" : ""} registered
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-850px text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-4">
                    User Name
                  </th>

                  <th className="px-4 py-4">
                    Email
                  </th>

                  <th className="px-4 py-4">
                    Role
                  </th>

                  <th className="px-4 py-4">
                    Joined Date
                  </th>

                  <th className="px-4 py-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800/60">
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr
                      key={user._id}
                      className="transition-colors hover:bg-slate-800/30"
                    >
                      {/* User */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 font-bold text-indigo-400">
                            {user.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <span className="font-bold text-white">
                            {user.name}
                          </span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-4 py-4 text-slate-300">
                        {user.email}
                      </td>

                      {/* Role */}
                      <td className="px-4 py-4">
                        <select
                          className="input max-w-36 px-2 py-1 text-xs font-bold"
                          value={user.role}
                          onChange={(e) =>
                            handleRoleChange(
                              user,
                              e
                            )
                          }
                        >
                          <option value="user">
                            User
                          </option>

                          <option value="organizer">
                            Organizer
                          </option>

                          <option value="admin">
                            Admin
                          </option>
                        </select>
                      </td>

                      {/* Joined */}
                      <td className="px-4 py-4 text-xs text-slate-400">
                        {formatDate(user.createdAt)}
                      </td>

                      {/* Delete */}
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          className="btn-danger inline-flex items-center gap-2 px-3 py-1.5 text-xs"
                          onClick={() =>
                            setSelected(user)
                          }
                        >
                          <FiTrash2 />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                        <FiUsers size={26} />
                      </div>

                      <h3 className="mt-4 text-lg font-black text-white">
                        No Users Found
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        There are currently no users
                        registered on the platform.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation */}
        {selected && (
          <ConfirmModal
            title="Delete User Account?"
            message={`Are you sure you want to delete ${selected.email}? All associated events and bookings will also be cleaned up.`}
            onCancel={() => setSelected(null)}
            onConfirm={handleDelete}
            loading={deleting}
          />
        )}
      </section>
    </main>
  );
}