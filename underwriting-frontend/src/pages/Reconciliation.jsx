import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  RefreshCw,
  User,
} from 'lucide-react'
import AssignModal from '../components/AssignModal'

const summaryData = {
  totalFetched: 142,
  completed: 98,
  completionRate: 69,
  gap1Total: 22,
  gap1New: 4,
  gap1InProgress: 14,
  gap1Escalated: 4,
  gap2Total: 14,
  gap3Total: 8,
  lastGenerated: 'Today at 05:00 PM (scheduled)',
}

const reconciliationRows = [
  {
    id: 1,
    gap: 'gap1',
    category: 'New',
    rn: 'RN-17690',
    insured: 'JOHN DOE',
    product: 'Motor',
    waiting: '2 hrs',
    owner: '-',
    severity: 'medium',
    reason: 'At capacity',
    source: 'System A',
    target: 'System B',
    expected: 'Proposal should exist',
    actual: 'No proposal found',
    nextAction: 'Assign to available underwriter',
  },
  {
    id: 2,
    gap: 'gap1',
    category: 'In progress',
    rn: 'RN-17682',
    insured: 'HASSAN SAID',
    product: 'Motor',
    waiting: '18 hrs',
    owner: 'John Mwangi',
    severity: 'medium',
    reason: 'Waiting for System B proposal',
    source: 'System A',
    target: 'System B',
    expected: 'Proposal generated within SLA',
    actual: 'Proposal still pending',
    nextAction: 'Follow up with System B team',
  },
  {
    id: 3,
    gap: 'gap1',
    category: 'Escalated',
    rn: 'RN-17671',
    insured: 'FATUMA ALLY',
    product: 'Marine',
    waiting: '3 days',
    owner: 'Ali Hassan',
    severity: 'high',
    reason: '48 working hours exceeded',
    source: 'System A',
    target: 'System B',
    expected: 'System B proposal found',
    actual: 'No matching proposal after repeated checks',
    nextAction: 'Manager review and manual reconciliation',
  },
  {
    id: 4,
    gap: 'gap2',
    category: 'Pending collection',
    rn: 'RN-17685',
    insured: 'MESHAH PIUS SINGOLYO',
    product: 'Motor',
    waiting: '1 day',
    owner: 'Sara Kimaro',
    severity: 'low',
    reason: 'Proposal found, collection missing',
    source: 'System B',
    target: 'Collections',
    expected: 'Collection ID should be posted',
    actual: 'No collection ID found',
    nextAction: 'Recheck collections bot and broker receipt',
  },
  {
    id: 5,
    gap: 'gap2',
    category: 'Pending collection',
    rn: 'RN-17677',
    insured: 'AMANI TRADERS LTD',
    product: 'Property',
    waiting: '2 days',
    owner: 'Peter Ndugu',
    severity: 'medium',
    reason: 'Premium available, payment not matched',
    source: 'System B',
    target: 'Collections',
    expected: 'Payment collection record',
    actual: 'Premium captured, collection unmatched',
    nextAction: 'Validate payment reference manually',
  },
  {
    id: 6,
    gap: 'gap3',
    category: 'Pending policy',
    rn: 'RN-17665',
    insured: 'JAMES OMONDI',
    product: 'Motor',
    waiting: '2 days',
    owner: 'John Mwangi',
    severity: 'high',
    reason: 'Collection found, policy missing',
    source: 'Collections',
    target: 'Policy',
    expected: 'Policy number issued',
    actual: 'Collection ID found, no policy generated',
    nextAction: 'Escalate policy generation queue',
  },
  {
    id: 7,
    gap: 'gap3',
    category: 'Pending policy',
    rn: 'RN-17661',
    insured: 'NAIROBI LOGISTICS',
    product: 'Marine',
    waiting: '1 day',
    owner: 'Peter Ndugu',
    severity: 'medium',
    reason: 'Policy schedule incomplete',
    source: 'Collections',
    target: 'Policy',
    expected: 'Policy schedule and number',
    actual: 'Schedule missing endorsement details',
    nextAction: 'Request missing endorsement details',
  },
]

const gapTabs = [
  { key: 'all', label: 'All gaps' },
  { key: 'gap1', label: 'System A to B' },
  { key: 'gap2', label: 'Proposal to Collection' },
  { key: 'gap3', label: 'Collection to Policy' },
]

export default function Reconciliation() {
  const [activeGap, setActiveGap] = useState('all')
  const [expanded, setExpanded] = useState(null)
  const [assignTask, setAssignTask] = useState(null)

  const filteredRows = useMemo(() => {
    if (activeGap === 'all') return reconciliationRows
    return reconciliationRows.filter((row) => row.gap === activeGap)
  }, [activeGap])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Reconciliation</h1>
          <p className="text-sm text-slate-500 mt-1">
            Track records that have not moved cleanly across underwriting systems.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50">
            <Download size={16} />
            Export
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
            <RefreshCw size={16} />
            Run Check
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <Metric label="Fetched" value={summaryData.totalFetched} />
        <Metric label="Completed" value={summaryData.completed} color="text-green-700" sub={`${summaryData.completionRate}% completion`} />
        <Metric label="Gap 1" value={summaryData.gap1Total} color="text-orange-700" sub="System A to B" />
        <Metric label="Gap 2" value={summaryData.gap2Total} color="text-amber-700" sub="Proposal to collection" />
        <Metric label="Gap 3" value={summaryData.gap3Total} color="text-red-700" sub="Collection to policy" />
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Clock size={16} className="text-blue-600" />
            Last generated: {summaryData.lastGenerated}
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusPill label="New" value={summaryData.gap1New} />
            <StatusPill label="In progress" value={summaryData.gap1InProgress} />
            <StatusPill label="Escalated" value={summaryData.gap1Escalated} intent="danger" />
          </div>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-slate-200">
        <div className="p-4 border-b border-slate-200">
          <div className="flex flex-wrap gap-2">
            {gapTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveGap(tab.key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeGap === tab.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="w-8"></th>
                {['Risk Note', 'Insured', 'Gap', 'Owner', 'Waiting', 'Severity', 'Action'].map((heading) => (
                  <th
                    key={heading}
                    className="text-left py-3 px-3 text-xs font-medium text-slate-500 uppercase tracking-wide"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <ReconciliationRow
                  key={row.id}
                  row={row}
                  expanded={expanded === row.id}
                  onToggle={() => setExpanded(expanded === row.id ? null : row.id)}
                  onAssign={() =>
                    setAssignTask({
                      riskNote: row.rn,
                      insured: row.insured,
                    })
                  }
                />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AssignModal
        task={assignTask}
        onClose={() => setAssignTask(null)}
        onAssign={(task, underwriter) => {
          console.log(`Assigned ${task.riskNote} to ${underwriter.name}`)
          setAssignTask(null)
        }}
      />
    </div>
  )
}

function ReconciliationRow({ row, expanded, onToggle, onAssign }) {
  return (
    <>
      <tr className="border-b border-slate-100 hover:bg-slate-50">
        <td className="py-3 pl-3">
          <button
            onClick={onToggle}
            className="text-slate-400 hover:text-slate-600"
            aria-label={`${expanded ? 'Collapse' : 'Expand'} ${row.rn}`}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </td>
        <td className="py-3 px-3 font-medium text-blue-700">{row.rn}</td>
        <td className="py-3 px-3 text-slate-700">
          <div>{row.insured}</div>
          <div className="text-xs text-slate-400">{row.product}</div>
        </td>
        <td className="py-3 px-3 text-slate-600">{row.category}</td>
        <td className="py-3 px-3 text-slate-600">{row.owner}</td>
        <td className="py-3 px-3 text-slate-600">{row.waiting}</td>
        <td className="py-3 px-3">
          <Severity severity={row.severity} />
        </td>
        <td className="py-3 px-3">
          <button
            onClick={onAssign}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <User size={12} />
            Assign
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="border-b border-slate-100 bg-slate-50">
          <td></td>
          <td colSpan={7} className="px-3 py-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <DetailCard title="Mismatch">
                <Detail label="Source" value={row.source} />
                <Detail label="Target" value={row.target} />
                <Detail label="Reason" value={row.reason} />
              </DetailCard>
              <DetailCard title="Expected vs Actual">
                <Detail label="Expected" value={row.expected} />
                <Detail label="Actual" value={row.actual} />
              </DetailCard>
              <DetailCard title="Recommended Action">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  {row.severity === 'high' ? (
                    <AlertTriangle size={16} className="text-red-600 mt-0.5" />
                  ) : (
                    <CheckCircle size={16} className="text-green-600 mt-0.5" />
                  )}
                  <span>{row.nextAction}</span>
                </div>
              </DetailCard>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

function Metric({ label, value, sub, color = 'text-slate-800' }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </div>
      <div className={`text-3xl font-semibold mt-2 ${color}`}>{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  )
}

function StatusPill({ label, value, intent = 'neutral' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
        intent === 'danger' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
      }`}
    >
      {label}
      <strong>{value}</strong>
    </span>
  )
}

function Severity({ severity }) {
  const styles = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-orange-100 text-orange-700',
    high: 'bg-red-100 text-red-700',
  }

  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[severity]}`}>
      {severity}
    </span>
  )
}

function DetailCard({ title, children }) {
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
