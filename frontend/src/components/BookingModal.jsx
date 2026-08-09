import { useState } from "react";
import { FiX, FiCalendar, FiShield } from "react-icons/fi";
import { formatCurrency } from "../utils/formatDate";

export default function BookingModal({
  event,
  onClose,
  onConfirm,
  loading,
}) {
  const [qty, setQty] = useState(1);

  const total = qty * event.ticketPrice;

  const handleQtyChange = (e) => {
    const val = Number(e.target.value) || 1;

    setQty(
      Math.max(
        1,
        Math.min(event.availableSeats, val)
      )
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-2xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <FiX size={22} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <FiCalendar size={22} />
          </div>

          <div>
            <h2 className="text-2xl font-black text-white">
              Reserve Tickets
            </h2>

            <p className="text-slate-400 text-xs line-clamp-1">
              {event.title}
            </p>
          </div>
        </div>

        {/* Quantity */}
        <div className="mt-6 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-bold text-slate-300 flex justify-between">
              <span>Select Quantity</span>

              <span className="text-indigo-400 text-xs">
                {event.availableSeats} seats left
              </span>
            </span>

            <input
              className="input text-lg font-bold text-center w-full"
              type="number"
              min="1"
              max={event.availableSeats}
              value={qty}
              onChange={handleQtyChange}
            />
          </label>

          {/* Price Summary */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 space-y-2">

            <div className="flex justify-between text-sm text-slate-400">
              <span>Price per ticket</span>

              <span className="text-slate-200">
                {formatCurrency(event.ticketPrice)}
              </span>
            </div>

            <div className="flex justify-between text-sm text-slate-400">
              <span>Quantity</span>

              <span className="text-slate-200">
                x {qty}
              </span>
            </div>

            <div className="border-t border-slate-800 pt-2 flex justify-between items-center">
              <span className="font-extrabold text-white">
                Total Amount
              </span>

              <span className="gradient-text font-black text-2xl">
                {formatCurrency(total)}
              </span>
            </div>
          </div>

          {/* Security Info */}
          <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
            <FiShield className="text-emerald-400" />

            <span>
              Instant booking confirmation & ticket generation
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-3">

          <button
            className="btn-secondary flex-1"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            disabled={loading || event.availableSeats < 1}
            className="btn-primary flex-1"
            onClick={() => onConfirm(qty)}
          >
            {loading ? "Processing..." : "Confirm Booking"}
          </button>

        </div>
      </div>
    </div>
  );
}