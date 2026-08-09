import { FiX, FiPrinter, FiCalendar, FiMapPin, FiUser, FiCheckCircle } from "react-icons/fi";
import { formatCurrency, formatDate } from "../utils/formatDate";

export default function TicketModal({ booking, onClose }) {
  if (!booking) return null;

  const event = booking.event || {};
  const user = booking.user || {};

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl rounded-3xl glass-modal border border-indigo-500/30 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-purple-600/20 blur-3xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/50 transition-colors"
        >
          <FiX size={20} />
        </button>

        {/* Ticket Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <FiCheckCircle size={24} />
          </span>
          <div>
            <span className="badge badge-emerald">Confirmed Pass</span>
            <h2 className="text-2xl font-black text-white mt-1">Official Event Pass</h2>
          </div>
        </div>

        {/* Ticket Body Card */}
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 relative">
          {/* Top Info */}
          <div className="border-b border-slate-800/80 pb-4 mb-4">
            <h3 className="text-xl font-extrabold text-white">{event.title || "Event Pass"}</h3>
            <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
              <FiMapPin className="text-indigo-400" /> {event.venue || "Venue TBD"}, {event.city}
            </p>
          </div>

          {/* Grid Metadata */}
          <div className="grid grid-cols-2 gap-4 text-sm mb-6">
            <div>
              <span className="text-slate-500 block text-xs font-bold uppercase tracking-wider">Date & Time</span>
              <span className="text-slate-200 font-semibold flex items-center gap-1.5 mt-1">
                <FiCalendar className="text-indigo-400" /> {formatDate(event.date)}
              </span>
              <span className="text-slate-400 text-xs block mt-0.5">{event.startTime} - {event.endTime}</span>
            </div>

            <div>
              <span className="text-slate-500 block text-xs font-bold uppercase tracking-wider">Ticket Holder</span>
              <span className="text-slate-200 font-semibold flex items-center gap-1.5 mt-1">
                <FiUser className="text-indigo-400" /> {user.name || "Attendee"}
              </span>
              <span className="text-slate-400 text-xs block mt-0.5">{user.email}</span>
            </div>

            <div>
              <span className="text-slate-500 block text-xs font-bold uppercase tracking-wider">Quantity</span>
              <span className="text-slate-200 font-extrabold text-lg">{booking.numberOfTickets} Ticket(s)</span>
            </div>

            <div>
              <span className="text-slate-500 block text-xs font-bold uppercase tracking-wider">Total Paid</span>
              <span className="gradient-text font-black text-lg">{formatCurrency(booking.totalAmount)}</span>
            </div>
          </div>

          {/* Ticket ID & Mock QR Code */}
          <div className="border-t border-slate-800/80 pt-5 flex items-center justify-between">
            <div>
              <span className="text-slate-500 block text-xs font-mono uppercase">Booking Reference</span>
              <span className="text-indigo-300 font-mono font-bold text-base tracking-wider">{booking.bookingId}</span>
            </div>

            {/* Generated SVG QR Pattern */}
            <div className="bg-white p-2 rounded-xl border border-slate-700 shadow-md">
              <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="100" fill="white" />
                <rect x="10" y="10" width="30" height="30" fill="black" />
                <rect x="15" y="15" width="20" height="20" fill="white" />
                <rect x="20" y="20" width="10" height="10" fill="black" />
                
                <rect x="60" y="10" width="30" height="30" fill="black" />
                <rect x="65" y="15" width="20" height="20" fill="white" />
                <rect x="70" y="20" width="10" height="10" fill="black" />

                <rect x="10" y="60" width="30" height="30" fill="black" />
                <rect x="15" y="65" width="20" height="20" fill="white" />
                <rect x="20" y="70" width="10" height="10" fill="black" />

                <rect x="50" y="50" width="10" height="10" fill="black" />
                <rect x="70" y="50" width="15" height="10" fill="black" />
                <rect x="50" y="70" width="15" height="15" fill="black" />
                <rect x="75" y="75" width="15" height="15" fill="black" />
              </svg>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-end gap-3 print:hidden">
          <button onClick={handlePrint} className="btn-primary">
            <FiPrinter size={18} /> Print Ticket
          </button>
        </div>
      </div>
    </div>
  );
}
