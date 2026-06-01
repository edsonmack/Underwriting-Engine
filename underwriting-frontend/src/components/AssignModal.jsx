import { X } from 'lucide-react'
import { underwriters } from '../data/sampleData'

export default function AssignModal({ task, onClose, onAssign }) {
  if (!task) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-4">
          <div>
            <h2 className="font-semibold text-slate-800">Reassign task</h2>
            <p className="text-xs text-slate-500 mt-1">
              {task.riskNote} - {task.insured}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            aria-label="Close assignment modal"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4 space-y-2">
          {underwriters.map((underwriter) => {
            const load = Math.round((underwriter.tasksToday / underwriter.capacity) * 100)

            return (
              <button
                key={underwriter.id}
                onClick={() => onAssign(task, underwriter)}
                className="w-full rounded-lg border border-slate-200 p-3 text-left hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-800">
                    {underwriter.name}
                  </span>
                  <span className="text-xs text-slate-500">
                    {underwriter.tasksToday}/{underwriter.capacity}
                  </span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full ${load >= 90 ? 'bg-orange-500' : 'bg-blue-500'}`}
                    style={{ width: `${Math.min(load, 100)}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-slate-500">
                  SLA rate {underwriter.slaRate}%
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
