import { useEffect, useState } from 'react'
import {
  Search,
  Download,
  User,
  CheckCircle,
  Clock,
  Play,
  RotateCcw,
  CalendarDays,
} from 'lucide-react'
import { StatusBadge, PriorityBadge } from '../components/Badge'
import AssignModal from '../components/AssignModal'
import { tasks as seedTasks, underwriters } from '../data/sampleData'
import { STATUS_LABELS } from '../constants'
import { apiGet, apiPatch, apiPost, mapTaskFromApi } from '../services/api'

const PIPELINE_STEPS = [
  { key: 'fetched', label: 'Risk Note' },
  { key: 'system_b', label: 'System B' },
  { key: 'collection', label: 'Collection' },
  { key: 'policy', label: 'Policy' },
]

function getPipelineStep(status) {
  if (['new', 'assigned', 'in_progress', 'awaiting_information'].includes(status)) {
    return 1
  }
  if (status === 'pending_collection') return 2
  if (status === 'pending_policy') return 3
  if (status === 'completed') return 4
  return 1
}

function PipelineTracker({ status }) {
  const current = getPipelineStep(status)

  return (
    <div className="flex items-center gap-0">
      {PIPELINE_STEPS.map((step, i) => {
        const done = current > i + 1
        const active = current === i + 1

        return (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs border ${
                  done
                    ? 'bg-green-100 border-green-500 text-green-600'
                    : active
                      ? 'bg-blue-100 border-blue-500 text-blue-600'
                      : 'bg-slate-100 border-slate-300 text-slate-400'
                }`}
              >
                {done ? (
                  <CheckCircle size={14} />
                ) : active ? (
                  <Clock size={12} />
                ) : (
                  <span>{i + 1}</span>
                )}
              </div>
              <span className="text-xs text-slate-500 mt-1 whitespace-nowrap">
                {step.label}
              </span>
            </div>
            {i < PIPELINE_STEPS.length - 1 && (
              <div className={`h-px w-10 mb-4 ${done ? 'bg-green-400' : 'bg-slate-200'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function SlaBar({ percent, due }) {
  const color =
    percent >= 100 ? 'bg-red-400' : percent >= 75 ? 'bg-orange-400' : 'bg-green-400'
  const textColor =
    percent >= 100 ? 'text-red-600' : percent >= 75 ? 'text-orange-600' : 'text-green-600'

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-slate-500">SLA</span>
        <span className={`text-xs font-medium ${textColor}`}>{due}</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
    </div>
  )
}

function formatSystemADate(value) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  const monthName = new Date(Number(year), Number(month) - 1, Number(day))
    .toLocaleString('en-US', { month: 'short' })
  return `${day}-${monthName}-${year}`
}

function toInputDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function TaskDetailPanel({ task, onAssign, onClose }) {
  const [note, setNote] = useState('')
  const [taskStatus, setTaskStatus] = useState(task.status)

  async function updateStatus(nextStatus) {
    setTaskStatus(nextStatus)
    try {
      await apiPatch(`/tasks/${task.id}/status`, { status: nextStatus })
    } catch {
      // Keep the local prototype responsive if the backend is unavailable.
    }
  }

  const canStart = taskStatus === 'assigned'
  const canProgress = taskStatus === 'in_progress'
  const isDone = taskStatus === 'completed'

  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="p-5 border-b border-slate-200 bg-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-lg font-semibold text-slate-800">{task.riskNote}</div>
            <div className="text-sm text-slate-500 mt-0.5">{task.insured}</div>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <StatusBadge status={taskStatus} />
              <PriorityBadge priority={task.priority} />
              <span className="bg-slate-100 text-slate-600 text-xs px-2.5 py-0.5 rounded-full">
                {task.product}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg font-light"
            aria-label="Close task detail"
          >
            x
          </button>
        </div>

        <div className="flex gap-2 mt-4 flex-wrap">
          {canStart && (
            <button
              onClick={() => updateStatus('in_progress')}
              className="flex items-center gap-1.5 px-4 py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Play size={12} /> Start task
            </button>
          )}
          {canProgress && (
            <>
              <button
                onClick={() => updateStatus('awaiting_information')}
                className="flex items-center gap-1.5 px-4 py-2 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Clock size={12} /> Awaiting info
              </button>
              <button
                onClick={() => updateStatus('completed')}
                className="flex items-center gap-1.5 px-4 py-2 text-xs bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <CheckCircle size={12} /> Mark complete
              </button>
            </>
          )}
          {taskStatus === 'awaiting_information' && (
            <button
              onClick={() => updateStatus('in_progress')}
              className="flex items-center gap-1.5 px-4 py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RotateCcw size={12} /> Resume
            </button>
          )}
          {isDone && (
            <div className="flex items-center gap-1.5 text-green-600 text-sm">
              <CheckCircle size={16} /> Completed
            </div>
          )}
          <button
            onClick={() => onAssign(task)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors ml-auto"
          >
            <User size={12} /> Reassign
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-5 space-y-5 bg-slate-50">
        <Section title="Pipeline Status">
          <PipelineTracker status={taskStatus} />
          <div className="mt-4">
            <SlaBar percent={task.slaPercent} due={task.due} />
          </div>
        </Section>

        <Section title="Risk Note Details">
          <DetailGrid
            rows={[
              ['Cover type', task.coverType],
              ['Vehicle reg', task.vehicleReg],
              ['Sticker No.', task.stickerNo || '-'],
              ['TACL No.', task.taclNo || '-'],
              ['Cover start', task.coverStart],
              ['Cover end', task.coverEnd],
              ['Company', task.company],
              ['Underwriter', task.underwriter],
            ]}
          />
        </Section>

        <Section title="System B Tracking">
          <DetailGrid
            blueValues
            rows={[
              ['Proposal No.', task.proposalNo],
              ['System ID', task.systemId],
              ['Premium', task.premium],
              ['Sum insured', task.sumInsured],
              ['Collection ID', task.collectionId],
              ['Policy No.', task.policyNo],
            ]}
          />
        </Section>

        <Section title="Notes">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note about this task..."
            rows={3}
            className="w-full text-sm border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-slate-50"
          />
          <div className="flex justify-end mt-2">
            <button className="px-4 py-1.5 text-xs bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
              Save note
            </button>
          </div>
        </Section>

        <Section title="Audit Trail">
          <div className="space-y-2">
            {task.audit.map((entry, i) => (
              <div
                key={`${entry.time}-${i}`}
                className="flex gap-3 text-xs py-1.5 border-b border-slate-100 last:border-0"
              >
                <span className="text-slate-400 w-20 flex-shrink-0">{entry.time}</span>
                <span className="font-medium text-slate-600 w-24 flex-shrink-0">
                  {entry.actor}
                </span>
                <span className="text-slate-600">{entry.action}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}

export default function Tasks() {
  const [tasks, setTasks] = useState(seedTasks)
  const [apiStatus, setApiStatus] = useState('sample')
  const [syncStatus, setSyncStatus] = useState({ state: 'idle', message: '' })
  const [search, setSearch] = useState('')
  const [statusFilter, setStatus] = useState('')
  const [productFilter, setProduct] = useState('')
  const [uwFilter, setUw] = useState('')
  const [selectedTask, setSelected] = useState(null)
  const [assignTask, setAssignTask] = useState(null)
  const [activeTab, setActiveTab] = useState('all')
  const today = toInputDate(new Date())
  const [systemAFromDate, setSystemAFromDate] = useState('2026-05-25')
  const [systemAToDate, setSystemAToDate] = useState(today)

  async function loadTasks() {
    const apiTasks = await apiGet('/tasks')
    setTasks(apiTasks.map(mapTaskFromApi))
    setApiStatus('live')
  }

  useEffect(() => {
    let ignore = false

    async function loadInitialTasks() {
      try {
        const apiTasks = await apiGet('/tasks')
        if (ignore) return
        setTasks(apiTasks.map(mapTaskFromApi))
        setApiStatus('live')
      } catch {
        if (!ignore) setApiStatus('sample')
      }
    }

    loadInitialTasks()
    return () => {
      ignore = true
    }
  }, [])

  async function importFromSystemA() {
    setSyncStatus({ state: 'loading', message: 'Fetching System A...' })
    try {
      const result = await apiPost('/tasks/system-a/import', {
        from_date: formatSystemADate(systemAFromDate),
        to_date: formatSystemADate(systemAToDate),
      })
      await loadTasks()
      setSyncStatus({
        state: 'success',
        message: `Fetched ${result.fetched}, imported ${result.imported}`,
      })
    } catch {
      setSyncStatus({
        state: 'error',
        message: 'System A sync failed',
      })
    }
  }

  const tabCounts = {
    all: tasks.length,
    open: tasks.filter((task) => !['completed', 'cancelled'].includes(task.status)).length,
    escalated: tasks.filter((task) => task.status === 'escalated').length,
    done: tasks.filter((task) => task.status === 'completed').length,
  }

  const filtered = tasks.filter((task) => {
    const tabMatch =
      activeTab === 'all'
        ? true
        : activeTab === 'open'
          ? !['completed', 'cancelled'].includes(task.status)
          : activeTab === 'escalated'
            ? task.status === 'escalated'
            : activeTab === 'done'
              ? task.status === 'completed'
              : true
    const query = search.toLowerCase()
    const searchMatch =
      !search ||
      task.riskNote.toLowerCase().includes(query) ||
      task.insured.toLowerCase().includes(query) ||
      task.policyNo?.toLowerCase().includes(query)
    const statusMatch = !statusFilter || task.status === statusFilter
    const productMatch = !productFilter || task.product === productFilter
    const uwMatch = !uwFilter || task.underwriter === uwFilter
    return tabMatch && searchMatch && statusMatch && productMatch && uwMatch
  })

  return (
    <div className="flex gap-4 h-full" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div
        className={`flex flex-col bg-white rounded-xl border border-slate-200 transition-all duration-200 ${
          selectedTask ? 'w-96 flex-shrink-0' : 'flex-1'
        }`}
      >
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h1 className="font-semibold text-slate-800">Tasks</h1>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  apiStatus === 'live'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {apiStatus === 'live' ? 'Live API' : 'Sample'}
              </span>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
              <Download size={12} /> Export
            </button>
          </div>

          <div className="flex gap-1 bg-slate-100 rounded-lg p-1 mb-3">
            {Object.entries(tabCounts).map(([tab, count]) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-xs font-medium transition-colors capitalize ${
                  activeTab === tab
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
                <span
                  className={`px-1.5 py-0.5 rounded-full text-xs ${
                    activeTab === tab
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative mb-2">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search risk note, insured..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-2 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2">
            <CalendarDays size={15} className="text-slate-400 flex-shrink-0" />
            <input
              type="date"
              value={systemAFromDate}
              max={systemAToDate}
              onChange={(e) => setSystemAFromDate(e.target.value)}
              className="min-w-0 flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="System A from date"
            />
            <input
              type="date"
              value={systemAToDate}
              min={systemAFromDate}
              max={today}
              onChange={(e) => setSystemAToDate(e.target.value)}
              className="min-w-0 flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="System A to date"
            />
            <button
              onClick={importFromSystemA}
              disabled={syncStatus.state === 'loading' || !systemAFromDate || !systemAToDate}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw size={12} />
              {syncStatus.state === 'loading' ? 'Syncing' : 'Sync'}
            </button>
            {syncStatus.message && (
              <span
                className={`text-xs ${
                  syncStatus.state === 'error' ? 'text-red-600' : 'text-slate-500'
                }`}
              >
                {syncStatus.message}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatus(e.target.value)}
              className="flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All statuses</option>
              {Object.entries(STATUS_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
            <select
              value={productFilter}
              onChange={(e) => setProduct(e.target.value)}
              className="flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All products</option>
              <option>Motor</option>
              <option>Property</option>
              <option>Marine</option>
            </select>
            <select
              value={uwFilter}
              onChange={(e) => setUw(e.target.value)}
              className="flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All UWs</option>
              {underwriters.map((u) => (
                <option key={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-auto divide-y divide-slate-100">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No tasks match your filters
            </div>
          ) : (
            filtered.map((task) => (
              <button
                key={task.id}
                onClick={() => setSelected(task)}
                className={`block w-full text-left p-4 cursor-pointer hover:bg-slate-50 transition-colors ${
                  selectedTask?.id === task.id
                    ? 'bg-blue-50 border-l-2 border-l-blue-500'
                    : task.status === 'escalated'
                      ? 'border-l-2 border-l-red-400'
                      : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-blue-700">
                    {task.riskNote}
                  </span>
                  <span className="text-xs text-slate-400">{task.age}</span>
                </div>
                <div className="text-xs text-slate-600 mb-2 truncate">
                  {task.insured}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <StatusBadge status={task.status} />
                  <span className="text-xs text-slate-400">{task.product}</span>
                </div>
                {task.underwriter && task.underwriter !== '-' && (
                  <div className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
                    <User size={10} />
                    {task.underwriter}
                  </div>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {selectedTask && (
        <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <TaskDetailPanel
            task={selectedTask}
            onAssign={(t) => setAssignTask(t)}
            onClose={() => setSelected(null)}
          />
        </div>
      )}

      <AssignModal
        task={assignTask}
        onClose={() => setAssignTask(null)}
        onAssign={(task, uw) => {
          console.log(`Assigned ${task.riskNote} to ${uw.name}`)
          setAssignTask(null)
        }}
      />
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">
        {title}
      </div>
      {children}
    </div>
  )
}

function DetailGrid({ rows, blueValues = false }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {rows.map(([label, value]) => (
        <div key={label}>
          <div className="text-xs text-slate-400">{label}</div>
          <div
            className={`text-sm font-medium mt-0.5 ${
              blueValues && value && value !== '-' ? 'text-blue-700' : 'text-slate-700'
            }`}
          >
            {value || '-'}
          </div>
        </div>
      ))}
    </div>
  )
}
