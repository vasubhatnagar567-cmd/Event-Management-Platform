export default function Loader({ full = false }) {
  return (
    <div className={`flex items-center justify-center ${full ? "min-h-[60vh]" : "py-12"}`}>
      <div className="relative flex items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500/20 border-t-indigo-500 shadow-lg shadow-indigo-500/30" />
        <div className="absolute h-6 w-6 rounded-full bg-indigo-500/10 blur-sm animate-pulse" />
      </div>
    </div>
  );
}
