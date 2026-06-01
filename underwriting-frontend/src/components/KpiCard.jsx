export default function KpiCard({ label, value, sub, color = 'text-slate-800', onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl border border-slate-200 p-5 text-left hover:border-blue-300 hover:shadow-sm transition-all w-full"
    >
      <div className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">
        {label}
      </div>
      <div className={`text-3xl font-semibold ${color}`}>{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </button>
  )
}
