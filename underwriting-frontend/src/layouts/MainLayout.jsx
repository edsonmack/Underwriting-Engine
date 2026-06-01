import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  GitCompare,
  Settings,
  Shield,
  Bell,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react'
import { ROUTES } from '../constants'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: ROUTES.DASHBOARD },
  { icon: ClipboardList, label: 'Tasks', to: ROUTES.TASKS },
  { icon: GitCompare, label: 'Reconciliation', to: ROUTES.RECONCILIATION },
  { icon: BarChart3, label: 'Reports', to: ROUTES.REPORTS },
  { icon: Settings, label: 'Settings', to: ROUTES.SETTINGS },
]

const searchTargets = [
  { term: 'dashboard', label: 'Dashboard overview', to: ROUTES.DASHBOARD },
  { term: 'rn-17 rn-17688 ali abdallah talib t623 t623dte', label: 'RN-17688 - Ali Abdallah Talib', to: ROUTES.TASKS },
  { term: 'rn-17671', label: 'RN-17671 escalation', to: ROUTES.RECONCILIATION },
  { term: 'rn-17665 james omondi policy', label: 'RN-17665 pending policy', to: ROUTES.RECONCILIATION },
  { term: 'reports', label: 'Reports and audit trail', to: ROUTES.REPORTS },
  { term: 'settings', label: 'System settings', to: ROUTES.SETTINGS_SYSTEM },
  { term: 'underwriter', label: 'Underwriter configuration', to: ROUTES.SETTINGS_UNDERWRITERS },
]

const initialNotifications = [
  {
    id: 1,
    title: 'RN-17671 escalated',
    detail: 'No System B proposal after 48 working hours.',
    to: ROUTES.RECONCILIATION,
  },
  {
    id: 2,
    title: 'Bot 3 run failed',
    detail: 'Collections scraper needs review.',
    to: ROUTES.REPORTS,
  },
  {
    id: 3,
    title: '4 tasks unassigned',
    detail: 'Assignment queue is waiting for capacity.',
    to: ROUTES.TASKS,
  },
]

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [query, setQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const navigate = useNavigate()
  const unreadCount = notifications.filter((item) => !item.read).length

  const matches = query.trim()
    ? searchTargets.filter((item) =>
        `${item.term} ${item.label}`.toLowerCase().includes(query.toLowerCase()),
      )
    : []

  function submitSearch(event) {
    event.preventDefault()
    const target = matches[0]
    if (target) {
      navigate(target.to)
      setQuery('')
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <aside
        className={`flex flex-col bg-blue-900 text-white transition-all duration-200 flex-shrink-0 ${
          collapsed ? 'w-16' : 'w-56'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-4 border-b border-blue-800">
          <Shield size={22} className="text-blue-300 flex-shrink-0" />
          {!collapsed && (
            <span className="font-semibold text-sm leading-tight">
              Underwriting
              <br />
              <span className="text-blue-300 font-normal text-xs">
                Workflow System
              </span>
            </span>
          )}
        </div>

        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(({ icon: Icon, label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-700 text-white font-medium'
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                }`
              }
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center gap-2 p-3 border-t border-blue-800 text-blue-300 hover:text-white hover:bg-blue-800 transition-colors"
        >
          {collapsed ? (
            <ChevronRight size={16} />
          ) : (
            <>
              <ChevronLeft size={16} />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
          <form onSubmit={submitSearch} className="relative">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search risk notes, insured names, policy numbers..."
              className="w-96 pl-9 pr-9 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-2 p-0.5 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
            {matches.length > 0 && (
              <div className="absolute top-11 left-0 z-40 w-96 rounded-xl border border-slate-200 bg-white shadow-lg">
                {matches.slice(0, 4).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      navigate(item.to)
                      setQuery('')
                    }}
                    className="block w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50 first:rounded-t-xl last:rounded-b-xl"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </form>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
              Dar es Salaam
            </span>

            <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Open notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </button>
            {showNotifications && (
              <>
              <button
                type="button"
                className="fixed inset-0 z-30 cursor-default"
                aria-label="Close notifications"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 top-11 z-40 w-80 rounded-xl border border-slate-200 bg-white shadow-lg">
                <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                  <div className="font-semibold text-sm text-slate-800">Notifications</div>
                  <button
                    className="text-xs text-blue-600 hover:text-blue-700"
                    onClick={() =>
                      setNotifications((items) =>
                        items.map((item) => ({ ...item, read: true })),
                      )
                    }
                  >
                    Mark all read
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {notifications.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(item.to)
                        setShowNotifications(false)
                      }}
                      className={`block w-full px-4 py-3 text-left hover:bg-slate-50 ${
                        item.read ? '' : 'bg-blue-50/50'
                      }`}
                    >
                      <div className="text-sm font-medium text-slate-800">{item.title}</div>
                      <div className="text-xs text-slate-500 mt-1">{item.detail}</div>
                      {!item.read && (
                        <div className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              </>
            )}
            </div>

            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-medium text-sm">
                JM
              </div>
              <div className="text-sm">
                <div className="font-medium text-slate-700">James Mwangi</div>
                <div className="text-xs text-slate-500">Manager</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
