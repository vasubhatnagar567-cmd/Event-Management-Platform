import { useState } from "react";
import { FiCalendar, FiClock, FiMapPin, FiDollarSign, FiUsers, FiImage, FiFileText } from "react-icons/fi";

const categories = ["Technology", "Music", "Sports", "Business", "Education", "Entertainment", "Workshop", "Other"];
const defaults = {
  title: "",
  description: "",
  category: "Technology",
  date: "",
  startTime: "10:00",
  endTime: "17:00",
  venue: "",
  address: "",
  city: "Noida",
  image: "",
  ticketPrice: 500,
  totalCapacity: 100,
};

export default function EventForm({ initial = {}, onSubmit, submitting = false, submitLabel = "Save Event" }) {
  const [form, setForm] = useState({
    ...defaults,
    ...initial,
    date: initial.date ? String(initial.date).slice(0, 10) : "",
  });

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      ticketPrice: Number(form.ticketPrice),
      totalCapacity: Number(form.totalCapacity),
    });
  };

  return (
    <form onSubmit={submit} className="glass-card p-6 md:p-8 space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Title */}
        <label className="block space-y-1.5 md:col-span-2">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiFileText className="text-indigo-400" /> Event Title *
          </span>
          <input
            className="input"
            name="title"
            placeholder="e.g. Future Tech Summit 2026"
            value={form.title}
            onChange={change}
            required
          />
        </label>

        {/* Category */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300">Category *</span>
          <select className="input" name="category" value={form.category} onChange={change}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        {/* Date */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiCalendar className="text-indigo-400" /> Date *
          </span>
          <input className="input" name="date" type="date" value={form.date} onChange={change} required />
        </label>

        {/* Start Time */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiClock className="text-indigo-400" /> Start Time *
          </span>
          <input className="input" name="startTime" type="time" value={form.startTime} onChange={change} required />
        </label>

        {/* End Time */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiClock className="text-indigo-400" /> End Time *
          </span>
          <input className="input" name="endTime" type="time" value={form.endTime} onChange={change} required />
        </label>

        {/* Venue */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiMapPin className="text-indigo-400" /> Venue Name *
          </span>
          <input className="input" name="venue" placeholder="e.g. Grand Convention Center" value={form.venue} onChange={change} required />
        </label>

        {/* City */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300">City *</span>
          <input className="input" name="city" placeholder="e.g. Noida / Delhi / Mumbai" value={form.city} onChange={change} required />
        </label>

        {/* Address */}
        <label className="block space-y-1.5 md:col-span-2">
          <span className="text-sm font-bold text-slate-300">Street Address *</span>
          <input className="input" name="address" placeholder="e.g. 102 Cyber Hub, Sector 62" value={form.address} onChange={change} required />
        </label>

        {/* Price */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiDollarSign className="text-indigo-400" /> Ticket Price (INR) *
          </span>
          <input className="input" name="ticketPrice" type="number" min="0" value={form.ticketPrice} onChange={change} required />
        </label>

        {/* Capacity */}
        <label className="block space-y-1.5">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiUsers className="text-indigo-400" /> Total Capacity *
          </span>
          <input className="input" name="totalCapacity" type="number" min="1" value={form.totalCapacity} onChange={change} required />
        </label>

        {/* Image URL */}
        <label className="block space-y-1.5 md:col-span-2">
          <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
            <FiImage className="text-indigo-400" /> Image Cover URL
          </span>
          <input className="input" name="image" placeholder="https://images.unsplash.com/..." value={form.image} onChange={change} />
        </label>

        {/* Description */}
        <label className="block space-y-1.5 md:col-span-2">
          <span className="text-sm font-bold text-slate-300">Event Description *</span>
          <textarea
            className="input min-h-36 resize-y"
            name="description"
            placeholder="Describe what attendees can expect from this event..."
            value={form.description}
            onChange={change}
            required
          />
        </label>
      </div>

      <button disabled={submitting} className="btn-primary w-full py-3.5 text-base">
        {submitting ? "Saving Event..." : submitLabel}
      </button>
    </form>
  );
}
