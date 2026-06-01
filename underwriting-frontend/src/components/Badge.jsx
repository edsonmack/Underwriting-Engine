import { STATUS_LABELS, STATUS_COLORS, PRIORITY_COLORS } from '../constants'

export function StatusBadge({ status }) {
  const label = STATUS_LABELS[status] || status
  const color = STATUS_COLORS[status] || 'bg-gray-100 text-gray-700'

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}
    >
      {label}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  const color = PRIORITY_COLORS[priority] || 'bg-gray-100 text-gray-700'
  const label = priority
    ? priority.charAt(0).toUpperCase() + priority.slice(1)
    : ''

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}
    >
      {label}
    </span>
  )
}
