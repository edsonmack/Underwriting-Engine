import { Fragment, useState } from 'react'
import { AlertTriangle, ChevronDown, ChevronUp, MessageSquare, User } from 'lucide-react'
import { PriorityBadge, StatusBadge } from './Badge'

export default function TaskTable({ tasks }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="w-8"></th>
            {['Risk Note', 'Insured', 'Product', 'Underwriter', 'Status', 'Priority', 'Age'].map(
              (heading) => (
                <th
                  key={heading}
                  className="text-left py-3 px-3 text-xs font-medium text-slate-500 uppercase tracking-wide"
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <Fragment key={task.id}>
              <tr
                onClick={() => setExpanded(expanded === task.id ? null : task.id)}
                className={`border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${
                  task.status === 'escalated' ? 'bg-red-50/60' : ''
                }`}
              >
                <td className="py-3 pl-2 text-slate-400">
                  {expanded === task.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </td>
                <td className="py-3 px-3 font-medium text-blue-700">{task.riskNote}</td>
                <td className="py-3 px-3 text-slate-700">{task.insured}</td>
                <td className="py-3 px-3 text-slate-600">{task.product}</td>
                <td className="py-3 px-3 text-slate-600">{task.underwriter}</td>
                <td className="py-3 px-3">
                  <StatusBadge status={task.status} />
                </td>
                <td className="py-3 px-3">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="py-3 px-3 text-slate-600">{task.age}</td>
              </tr>

              {expanded === task.id && (
                <tr className="border-b border-slate-100 bg-slate-50">
                  <td></td>
                  <td colSpan={7} className="px-3 py-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      <DetailPanel title="Risk Details">
                        <Detail label="TACL No." value={task.taclNo} />
                        <Detail label="Vehicle / Asset" value={task.vehicleReg} />
                        <Detail label="Cover Type" value={task.coverType} />
                        <Detail label="Company" value={task.company} />
                      </DetailPanel>

                      <DetailPanel title="System Tracking">
                        <Detail label="Proposal No." value={task.proposalNo} />
                        <Detail label="Collection ID" value={task.collectionId} />
                        <Detail label="Policy No." value={task.policyNo} />
                        <Detail label="Premium" value={task.premium} />
                      </DetailPanel>

                      <DetailPanel title="Actions">
                        <div className="flex flex-wrap gap-2">
                          <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                            <User size={14} />
                            Assign
                          </button>
                          <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50">
                            <MessageSquare size={14} />
                            Add Note
                          </button>
                          <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium hover:bg-red-100">
                            <AlertTriangle size={14} />
                            Escalate
                          </button>
                        </div>
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-slate-500 mb-1">
                            <span>SLA progress</span>
                            <span>{task.slaPercent}%</span>
                          </div>
                          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                task.slaPercent > 85 ? 'bg-red-500' : 'bg-blue-500'
                              }`}
                              style={{ width: `${task.slaPercent}%` }}
                            />
                          </div>
                          <div className="text-xs text-slate-500 mt-2">{task.due}</div>
                        </div>
                      </DetailPanel>
                    </div>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DetailPanel({ title, children }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="flex justify-between gap-3 text-xs">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-700 text-right">{value}</span>
    </div>
  )
}
