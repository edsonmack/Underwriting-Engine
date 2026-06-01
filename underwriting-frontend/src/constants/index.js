export const ROUTES = {
  DASHBOARD: '/',
  TASKS: '/tasks',
  RECONCILIATION: '/reconciliation',
  REPORTS: '/reports',
  SETTINGS: '/settings',
  SETTINGS_UNDERWRITERS: '/settings/underwriters',
  SETTINGS_SYSTEM: '/settings/system',
  SETTINGS_USERS: '/settings/users',
}

export const STATUS_LABELS = {
  new: 'New',
  assigned: 'Assigned',
  in_progress: 'In Progress',
  awaiting_information: 'Awaiting Info',
  pending_collection: 'Pending Collection',
  pending_policy: 'Pending Policy',
  completed: 'Completed',
  escalated: 'Escalated',
  cancelled: 'Cancelled',
  amended: 'Amended',
}

export const STATUS_COLORS = {
  new: 'bg-gray-100 text-gray-700',
  assigned: 'bg-purple-100 text-purple-700',
  in_progress: 'bg-blue-100 text-blue-700',
  awaiting_information: 'bg-yellow-100 text-yellow-700',
  pending_collection: 'bg-orange-100 text-orange-700',
  pending_policy: 'bg-orange-100 text-orange-700',
  completed: 'bg-green-100 text-green-700',
  escalated: 'bg-red-100 text-red-700',
  cancelled: 'bg-gray-100 text-gray-500',
  amended: 'bg-amber-100 text-amber-700',
}

export const PRIORITY_COLORS = {
  normal: 'bg-gray-100 text-gray-700',
  high: 'bg-orange-100 text-orange-700',
  urgent: 'bg-red-100 text-red-700',
}

export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  UNDERWRITER: 'underwriter',
  OPERATIONS: 'operations',
}
