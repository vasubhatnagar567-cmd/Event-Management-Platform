import { FiAlertTriangle } from "react-icons/fi";

export default function ConfirmModal({
  title = "Are you sure?",
  message = "This action cannot be undone.",
  onCancel,
  onConfirm,
  loading = false,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md rounded-3xl glass-modal border border-rose-500/30 p-6 md:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
            <FiAlertTriangle size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">{title}</h2>
          </div>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed mt-2">{message}</p>

        <div className="mt-8 flex gap-3">
          <button className="btn-secondary flex-1" onClick={onCancel}>
            Cancel
          </button>
          <button disabled={loading} className="btn-danger flex-1" onClick={onConfirm}>
            {loading ? "Processing..." : "Confirm Action"}
          </button>
        </div>
      </div>
    </div>
  );
}
