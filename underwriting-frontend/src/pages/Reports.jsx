import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Clock,
  Download,
  FileText,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const productivityData = {
  summary: {
    totalAssigned: 164,
    completed: 152,
    completionRate: 93,
    escalated: 5,
    escalationRate: 3,
    avgSla: 93,
  },
  byUnderwriter: [
    { name: 'John Mwangi', assigned: 45, completed: 38, escalated: 3, avgTurnaround: '5.2 hrs', slaRate: 84, status: 'below' },
    { name: 'Sara Kimaro', assigned: 38, completed: 37, escalated: 0, avgTurnaround: '3.8 hrs', slaRate: 100, status: 'on' },
    { name: 'Peter Ndugu', assigned: 52, completed: 48, escalated: 2, avgTurnaround: '4.5 hrs', slaRate: 92, status: 'on' },
    { name: 'Ali Hassan', assigned: 29, completed: 29, escalated: 0, avgTurnaround: '3.1 hrs', slaRate: 100, status: 'on' },
  ],
  dailyChart: [
    { day: '1', completed: 6, escalated: 0 },
    { day: '3', completed: 8, escalated: 0 },
    { day: '5', completed: 5, escalated: 1 },
    { day: '7', completed: 7, escalated: 0 },
    { day: '9', completed: 9, escalated: 0 },
    { day: '11', completed: 6, escalated: 0 },
    { day: '13', completed: 8, escalated: 1 },
    { day: '15', completed: 7, escalated: 0 },
    { day: '17', completed: 5, escalated: 0 },
    { day: '19', completed: 8, escalated: 0 },
    { day: '21', completed: 6, escalated: 0 },
    { day: '23', completed: 9, escalated: 1 },
    { day: '25', completed: 7, escalated: 0 },
    { day: '27', completed: 6, escalated: 1 },
    { day: '29', completed: 8, escalated: 0 },
  ],
}

const backlogData = {
  summary: {
    totalOpen: 44,
    unassigned: 4,
    overdue: 16,
    oldestDays: 7,
    oldestRn: 'RN-17640',
  },
  aging: [
    { bucket: '< 1 day', count: 8, color: '#4ade80' },
    { bucket: '1-2 days', count: 20, color: '#fb923c' },
    { bucket: '> 2 days', count: 16, color: '#f87171' },
  ],
  byUnderwriter: [
    { name: 'John Mwangi', open: 6, oldest: '3 days', escalated: 1 },
    { name: 'Sara Kimaro', open: 3, oldest: '1 day', escalated: 0 },
    { name: 'Peter Ndugu', open: 8, oldest: '4.5 days', escalated: 2 },
    { name: 'Ali Hassan', open: 2, oldest: '6 hrs', escalated: 0 },
    { name: 'Unassigned', open: 4, oldest: '8 hrs', escalated: 0 },
  ],
  overdueTasks: [
    { rn: 'RN-17640', insured: 'JOSEPH KARIMI', product: 'Motor', uw: 'Peter Ndugu', age: '7 days', status: 'Escalated' },
    { rn: 'RN-17648', insured: 'AMINA HASSAN', product: 'Property', uw: 'Peter Ndugu', age: '4.5 days', status: 'In progress' },
    { rn: 'RN-17655', insured: 'DANIEL WAWERU', product: 'Motor', uw: 'John Mwangi', age: '3 days', status: 'Escalated' },
    { rn: 'RN-17658', insured: 'LUCY ODHIAMBO', product: 'Marine', uw: 'Peter Ndugu', age: '2.5 days', status: 'In progress' },
  ],
}

const turnaroundData = {
  summary: {
    avgEndToEnd: '24.2 hrs',
    avgStage1: '4.2 hrs',
    avgStage2: '11.3 hrs',
    avgStage3: '8.7 hrs',
  },
  stageChart: [
    { stage: 'Stage 1', Motor: 3.8, Property: 5.1, Marine: 6.2 },
    { stage: 'Stage 2', Motor: 10.0, Property: 13.2, Marine: 14.8 },
    { stage: 'Stage 3', Motor: 8.3, Property: 10.1, Marine: 11.2 },
  ],
  byUnderwriter: [
    { name: 'John Mwangi', avgStage1: '5.2 hrs', avgEndToEnd: '26 hrs', fastest: '1.2 hrs', slaRate: 84 },
    { name: 'Sara Kimaro', avgStage1: '3.8 hrs', avgEndToEnd: '22 hrs', fastest: '0.8 hrs', slaRate: 100 },
    { name: 'Peter Ndugu', avgStage1: '4.5 hrs', avgEndToEnd: '24 hrs', fastest: '1.0 hrs', slaRate: 92 },
    { name: 'Ali Hassan', avgStage1: '3.1 hrs', avgEndToEnd: '20 hrs', fastest: '0.6 hrs', slaRate: 100 },
  ],
}

const accountabilityUsers = [
  {
    name: 'John Mwangi',
    assigned: 45,
    completed: 38,
    escalated: 3,
    reassigned: 2,
    avgStart: '22 min',
    avgComplete: '5.2 hrs',
    sla: 84,
    notes: 12,
    logins: 22,
    actions: { opened: 45, inProgress: 43, awaiting: 4, completed: 38, notes: 12 },
  },
  {
    name: 'Sara Kimaro',
    assigned: 38,
    completed: 37,
    escalated: 0,
    reassigned: 0,
    avgStart: '15 min',
    avgComplete: '3.8 hrs',
    sla: 100,
    notes: 8,
    logins: 22,
    actions: { opened: 38, inProgress: 38, awaiting: 1, completed: 37, notes: 8 },
  },
  {
    name: 'Peter Ndugu',
    assigned: 52,
    completed: 48,
    escalated: 2,
    reassigned: 1,
    avgStart: '18 min',
    avgComplete: '4.5 hrs',
    sla: 92,
    notes: 15,
    logins: 21,
    actions: { opened: 52, inProgress: 51, awaiting: 3, completed: 48, notes: 15 },
  },
  {
    name: 'Ali Hassan',
    assigned: 29,
    completed: 29,
    escalated: 0,
    reassigned: 0,
    avgStart: '12 min',
    avgComplete: '3.1 hrs',
    sla: 100,
    notes: 6,
    logins: 20,
    actions: { opened: 29, inProgress: 29, awaiting: 0, completed: 29, notes: 6 },
  },
]

const auditLogs = [
  { time: '10:18 AM', user: 'Bot 2', rn: 'RN-17688', action: 'status_changed', detail: 'Proposal found - UW-2026-00891' },
  { time: '10:15 AM', user: 'John Mwangi', rn: 'RN-17688', action: 'status_changed', detail: 'Assigned to in progress' },
  { time: '10:00 AM', user: 'Sara Kimaro', rn: 'RN-17685', action: 'completed', detail: 'Task marked complete' },
  { time: '09:45 AM', user: 'Bot 1', rn: 'RN-17692', action: 'created', detail: 'Fetched from System A - Motor, T881KDA' },
  { time: '09:45 AM', user: 'System', rn: 'RN-17692', action: 'assigned', detail: 'Auto-assigned to Ali Hassan' },
  { time: '09:30 AM', user: 'Peter Ndugu', rn: 'RN-17680', action: 'note_added', detail: 'Waiting for vehicle inspection report' },
  { time: '09:00 AM', user: 'Bot 3', rn: 'RN-17660', action: 'completed', detail: 'Policy No. POL-2026-10045 found' },
  { time: '08:45 AM', user: 'James Mwangi', rn: 'RN-17671', action: 'escalated', detail: '48hr threshold exceeded - no System B proposal' },
  { time: '08:30 AM', user: 'Bot 2', rn: 'RN-17675', action: 'status_changed', detail: 'Proposal found - UW-2026-00879' },
  { time: '08:00 AM', user: 'System', rn: 'RN-17671', action: 'escalated', detail: 'Auto-escalated - 48 working hours exceeded' },
]

const rnHistories = [
  {
    rn: 'RN-17688',
    insured: 'ALI ABDALLAH TALIB',
    cover: 'Motor - Third Party Only',
    logs: [
      { t: '09:32 AM', u: 'Bot 1', a: 'Fetched from System A - Motor, T623DTE' },
      { t: '09:32 AM', u: 'System', a: 'Auto-assigned to John Mwangi' },
      { t: '10:15 AM', u: 'John Mwangi', a: 'Task opened - in progress' },
      { t: '10:18 AM', u: 'Bot 2', a: 'Proposal No. UW-2026-00891 found' },
    ],
  },
  {
    rn: 'RN-17660',
    insured: 'GRACE TEMBA',
    cover: 'Motor - Comprehensive',
    logs: [
      { t: '4 days ago', u: 'Bot 1', a: 'Fetched from System A' },
      { t: '4 days ago', u: 'System', a: 'Auto-assigned to Peter Ndugu' },
      { t: '3 days ago', u: 'Bot 2', a: 'Proposal No. found' },
      { t: '2 days ago', u: 'Bot 3', a: 'Collection ID found' },
      { t: 'Yesterday', u: 'Bot 3', a: 'Policy No. generated - completed' },
    ],
  },
]

const reportTabs = [
  { key: 'productivity', label: 'Productivity', icon: TrendingUp },
  { key: 'backlog', label: 'Backlog', icon: AlertTriangle },
  { key: 'turnaround', label: 'Turnaround', icon: Clock },
  { key: 'accountability', label: 'Accountability', icon: Users },
  { key: 'audit', label: 'Audit Trail', icon: FileText },
]

export default function Reports() {
  const [activeTab, setActiveTab] = useState('productivity')
  const [auditSearch, setAuditSearch] = useState('')

  const filteredAuditLogs = useMemo(() => {
    const query = auditSearch.toLowerCase()
    if (!query) return auditLogs
    return auditLogs.filter((log) =>
      [log.time, log.user, log.rn, log.action, log.detail]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [auditSearch])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Reports</h1>
          <p className="text-sm text-slate-500 mt-1">
            Productivity, backlog, turnaround, accountability, and audit views.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <Download size={16} />
          Export Report
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-1 flex flex-wrap gap-1">
        {reportTabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === key
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'productivity' && <ProductivityReport />}
      {activeTab === 'backlog' && <BacklogReport />}
      {activeTab === 'turnaround' && <TurnaroundReport />}
      {activeTab === 'accountability' && <AccountabilityReport />}
      {activeTab === 'audit' && (
        <AuditReport
          auditSearch={auditSearch}
          setAuditSearch={setAuditSearch}
          filteredAuditLogs={filteredAuditLogs}
        />
      )}
    </div>
  )
}

function ProductivityReport() {
  return (
    <div className="space-y-6">
      <SummaryGrid>
        <Metric label="Assigned" value={productivityData.summary.totalAssigned} />
        <Metric label="Completed" value={productivityData.summary.completed} color="text-green-700" />
        <Metric label="Completion Rate" value={`${productivityData.summary.completionRate}%`} color="text-blue-700" />
        <Metric label="Escalated" value={productivityData.summary.escalated} color="text-red-700" />
        <Metric label="Average SLA" value={`${productivityData.summary.avgSla}%`} />
      </SummaryGrid>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel title="Daily Completed vs Escalated">
          <ChartShell>
              <LineChart width={560} height={280} data={productivityData.dailyChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#2563eb" strokeWidth={2} />
                <Line type="monotone" dataKey="escalated" stroke="#dc2626" strokeWidth={2} />
              </LineChart>
          </ChartShell>
        </Panel>

        <Panel title="Underwriter Output">
          <ChartShell>
              <BarChart width={560} height={280} data={productivityData.byUnderwriter}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="assigned" fill="#93c5fd" />
                <Bar dataKey="completed" fill="#22c55e" />
                <Bar dataKey="escalated" fill="#ef4444" />
              </BarChart>
          </ChartShell>
        </Panel>
      </div>

      <Panel title="Productivity Table">
        <DataTable
          columns={['Underwriter', 'Assigned', 'Completed', 'Escalated', 'Avg Turnaround', 'SLA Rate']}
          rows={productivityData.byUnderwriter.map((row) => [
            row.name,
            row.assigned,
            row.completed,
            row.escalated,
            row.avgTurnaround,
            `${row.slaRate}%`,
          ])}
        />
      </Panel>
    </div>
  )
}

function BacklogReport() {
  return (
    <div className="space-y-6">
      <SummaryGrid>
        <Metric label="Total Open" value={backlogData.summary.totalOpen} />
        <Metric label="Unassigned" value={backlogData.summary.unassigned} color="text-orange-700" />
        <Metric label="Overdue" value={backlogData.summary.overdue} color="text-red-700" />
        <Metric label="Oldest Age" value={`${backlogData.summary.oldestDays} days`} />
        <Metric label="Oldest RN" value={backlogData.summary.oldestRn} color="text-blue-700" />
      </SummaryGrid>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel title="Aging Distribution">
          <ChartShell>
              <PieChart width={560} height={280}>
                <Pie data={backlogData.aging} dataKey="count" nameKey="bucket" outerRadius={100} label>
                  {backlogData.aging.map((entry) => (
                    <Cell key={entry.bucket} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
          </ChartShell>
        </Panel>

        <Panel title="Open Work by Underwriter">
          <DataTable
            columns={['Underwriter', 'Open', 'Oldest', 'Escalated']}
            rows={backlogData.byUnderwriter.map((row) => [
              row.name,
              row.open,
              row.oldest,
              row.escalated,
            ])}
          />
        </Panel>
      </div>

      <Panel title="Overdue Tasks">
        <DataTable
          columns={['Risk Note', 'Insured', 'Product', 'Underwriter', 'Age', 'Status']}
          rows={backlogData.overdueTasks.map((row) => [
            row.rn,
            row.insured,
            row.product,
            row.uw,
            row.age,
            row.status,
          ])}
        />
      </Panel>
    </div>
  )
}

function TurnaroundReport() {
  return (
    <div className="space-y-6">
      <SummaryGrid>
        <Metric label="End to End" value={turnaroundData.summary.avgEndToEnd} />
        <Metric label="Assign to System B" value={turnaroundData.summary.avgStage1} />
        <Metric label="System B to Collection" value={turnaroundData.summary.avgStage2} />
        <Metric label="Collection to Policy" value={turnaroundData.summary.avgStage3} />
      </SummaryGrid>

      <Panel title="Average Hours by Stage and Product">
        <ChartShell>
            <BarChart width={720} height={280} data={turnaroundData.stageChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Motor" fill="#2563eb" />
              <Bar dataKey="Property" fill="#f59e0b" />
              <Bar dataKey="Marine" fill="#14b8a6" />
            </BarChart>
        </ChartShell>
      </Panel>

      <Panel title="Turnaround by Underwriter">
        <DataTable
          columns={['Underwriter', 'Avg Stage 1', 'Avg End to End', 'Fastest', 'SLA Rate']}
          rows={turnaroundData.byUnderwriter.map((row) => [
            row.name,
            row.avgStage1,
            row.avgEndToEnd,
            row.fastest,
            `${row.slaRate}%`,
          ])}
        />
      </Panel>
    </div>
  )
}

function AccountabilityReport() {
  return (
    <div className="space-y-6">
      <Panel title="User Accountability Matrix">
        <DataTable
          columns={['User', 'Assigned', 'Completed', 'Escalated', 'Reassigned', 'Avg Start', 'Avg Complete', 'SLA']}
          rows={accountabilityUsers.map((row) => [
            row.name,
            row.assigned,
            row.completed,
            row.escalated,
            row.reassigned,
            row.avgStart,
            row.avgComplete,
            `${row.sla}%`,
          ])}
        />
      </Panel>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {accountabilityUsers.map((user) => (
          <Panel key={user.name} title={user.name}>
            <div className="grid grid-cols-5 gap-2 text-center">
              {Object.entries(user.actions).map(([action, count]) => (
                <div key={action} className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <div className="text-lg font-semibold text-slate-800">{count}</div>
                  <div className="text-[11px] text-slate-500 capitalize">{action}</div>
                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}

function AuditReport({ auditSearch, setAuditSearch, filteredAuditLogs }) {
  return (
    <div className="space-y-6">
      <Panel title="Audit Search">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            value={auditSearch}
            onChange={(event) => setAuditSearch(event.target.value)}
            placeholder="Search user, risk note, action, or detail..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </Panel>

      <Panel title="Audit Trail">
        <DataTable
          columns={['Time', 'User', 'Risk Note', 'Action', 'Detail']}
          rows={filteredAuditLogs.map((row) => [
            row.time,
            row.user,
            row.rn,
            row.action,
            row.detail,
          ])}
        />
      </Panel>

      <Panel title="Risk Note Histories">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {rnHistories.map((history) => (
            <div key={history.rn} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-blue-700">{history.rn}</div>
                  <div className="text-sm text-slate-700">{history.insured}</div>
                  <div className="text-xs text-slate-500">{history.cover}</div>
                </div>
                <BarChart3 size={18} className="text-slate-400" />
              </div>
              <div className="mt-4 space-y-3">
                {history.logs.map((log, index) => (
                  <div key={`${history.rn}-${index}`} className="flex gap-3 text-xs">
                    <span className="w-20 flex-shrink-0 text-slate-400">{log.t}</span>
                    <span className="w-24 flex-shrink-0 font-medium text-slate-600">{log.u}</span>
                    <span className="text-slate-600">{log.a}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}

function SummaryGrid({ children }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">{children}</div>
}

function Metric({ label, value, color = 'text-slate-800' }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </div>
      <div className={`text-2xl font-semibold mt-2 ${color}`}>{value}</div>
    </div>
  )
}

function Panel({ title, children }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200">
      <div className="px-5 py-4 border-b border-slate-200">
        <h2 className="font-semibold text-slate-800">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}

function ChartShell({ children }) {
  return <div className="w-full overflow-x-auto">{children}</div>
}

function DataTable({ columns, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            {columns.map((column) => (
              <th
                key={column}
                className="text-left py-3 px-3 text-xs font-medium text-slate-500 uppercase tracking-wide"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-slate-100 last:border-0">
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className="py-3 px-3 text-slate-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
