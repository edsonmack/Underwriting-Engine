import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  RefreshCcw,
  ShieldCheck,
  Users,
} from 'lucide-react'
import KpiCard from '../components/KpiCard'
import TaskTable from '../components/TaskTable'
import {
  alerts,
  botStatus as seedBotStatus,
  kpiData as seedKpiData,
  tasks as seedTasks,
  unassignedTasks,
  underwriters,
} from '../data/sampleData'
import { apiGet, mapTaskFromApi } from '../services/api'

const filterOptions = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Collection', value: 'pending_collection' },
  { label: 'Policy', value: 'pending_policy' },
  { label: 'Escalated', value: 'escalated' },
  { label: 'Completed', value: 'completed' },
]

export default function Dashboard() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [kpiData, setKpiData] = useState(seedKpiData)
  const [botStatus, setBotStatus] = useState(seedBotStatus)
  const [tasks, setTasks] = useState(seedTasks)
  const [apiStatus, setApiStatus] = useState('sample')

  useEffect(() => {
    let ignore = false

    async function loadDashboard() {
      try {
        const [dashboard, apiTasks] = await Promise.all([
          apiGet('/dashboard'),
          apiGet('/tasks'),
        ])
        if (ignore) return
        setKpiData({
          totalFetched: dashboard.kpis.total_fetched,
          completed: dashboard.kpis.completed,
          completionRate: dashboard.kpis.completion_rate,
          inFlight: dashboard.kpis.in_flight,
          escalated: dashboard.kpis.escalated,
          unassigned: dashboard.kpis.unassigned,
          awaitingSystemB: dashboard.kpis.awaiting_system_b,
          awaitingCollection: dashboard.kpis.awaiting_collection,
          awaitingPolicy: dashboard.kpis.awaiting_policy,
        })
        setBotStatus(dashboard.bots)
        setTasks(apiTasks.map(mapTaskFromApi))
        setApiStatus('live')
      } catch {
        if (!ignore) setApiStatus('sample')
      }
    }

    loadDashboard()
    return () => {
      ignore = true
    }
  }, [])

  const filteredTasks = useMemo(() => {
    if (statusFilter === 'all') return tasks
    return tasks.filter((task) => task.status === statusFilter)
  }, [statusFilter])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Underwriting Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Daily pipeline status, automation health, and underwriter workload.
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            apiStatus === 'live'
              ? 'bg-green-100 text-green-700'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {apiStatus === 'live' ? 'Live API' : 'Sample data'}
        </span>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          <RefreshCcw size={16} />
          Sync Now
        </button>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <KpiCard label="Fetched Today" value={kpiData.totalFetched} sub="From System A" />
        <KpiCard
          label="Completed"
          value={kpiData.completed}
          sub={`${kpiData.completionRate}% completion rate`}
          color="text-green-700"
        />
        <KpiCard label="In Flight" value={kpiData.inFlight} sub="Active underwriting" />
        <KpiCard
          label="Escalated"
          value={kpiData.escalated}
          sub="Needs manager review"
          color="text-red-700"
        />
        <KpiCard
          label="Unassigned"
          value={kpiData.unassigned}
          sub="Awaiting allocation"
          color="text-orange-700"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Panel title="Automation Health" icon={ShieldCheck}>
          <div className="space-y-3">
            {botStatus.map((bot) => (
              <div
                key={bot.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
              >
                <div>
                  <div className="font-medium text-sm text-slate-700">{bot.name}</div>
                  <div className="text-xs text-slate-500">
                    Last run {bot.lastRun} - {bot.detail}
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    bot.status === 'success' ? 'text-green-700' : 'text-red-700'
                  }`}
                >
                  {bot.status === 'success' ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <AlertTriangle size={14} />
                  )}
                  {bot.status}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Alerts" icon={AlertTriangle}>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`rounded-lg border p-3 ${
                  alert.type === 'danger'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <div className="font-medium text-sm text-slate-800">{alert.title}</div>
                <div className="text-xs text-slate-600 mt-1">{alert.detail}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Unassigned Queue" icon={Clock}>
          <div className="space-y-2">
            {unassignedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
              >
                <div>
                  <div className="font-medium text-sm text-blue-700">{task.riskNote}</div>
                  <div className="text-xs text-slate-500">
                    {task.insured} - {task.product}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium text-orange-700">{task.waiting}</div>
                  <div className="text-xs text-slate-500">{task.reason}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <Panel title="Underwriter Workload" icon={Users}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                {[
                  'Underwriter',
                  'Assigned',
                  'In Progress',
                  'Completed',
                  'Escalated',
                  'Capacity',
                  'SLA Rate',
                ].map((heading) => (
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
              {underwriters.map((person) => {
                const capacityPercent = Math.round(
                  (person.tasksToday / person.capacity) * 100,
                )

                return (
                  <tr key={person.id} className="border-b border-slate-100">
                    <td className="py-3 px-3 font-medium text-slate-700">{person.name}</td>
                    <td className="py-3 px-3">{person.assigned}</td>
                    <td className="py-3 px-3">{person.inProgress}</td>
                    <td className="py-3 px-3 text-green-700">{person.completed}</td>
                    <td className="py-3 px-3 text-red-700">{person.escalated}</td>
                    <td className="py-3 px-3 min-w-44">
                      <div className="flex items-center gap-3">
                        <div className="h-2 flex-1 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              capacityPercent >= 90 ? 'bg-orange-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${capacityPercent}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">
                          {person.tasksToday}/{person.capacity}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-700">
                      {person.slaRate}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Task List" icon={Clock}>
        <div className="flex flex-wrap gap-2 mb-4">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                statusFilter === option.value
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <TaskTable tasks={filteredTasks} />
      </Panel>
    </div>
  )
}

function Panel({ title, icon: Icon, children }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200">
      <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
        <Icon size={18} className="text-blue-600" />
        <h2 className="font-semibold text-slate-800">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}
