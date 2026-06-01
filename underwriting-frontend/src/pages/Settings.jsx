import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  Check,
  Edit2,
  Eye,
  EyeOff,
  Plus,
  Save,
  Shield,
  Sliders,
  Trash2,
  UserCog,
  Users,
  X,
} from 'lucide-react'

const PRODUCT_CLASSES = ['Motor', 'Property', 'Marine', 'Medical', 'Bonds']

const initialUnderwriters = [
  {
    id: 1,
    name: 'John Mwangi',
    email: 'john.mwangi@company.com',
    branch: 'Dar es Salaam',
    capacity: 20,
    active: true,
    products: ['Motor', 'Property'],
  },
  {
    id: 2,
    name: 'Sara Kimaro',
    email: 'sara.kimaro@company.com',
    branch: 'Dar es Salaam',
    capacity: 15,
    active: true,
    products: ['Motor'],
  },
  {
    id: 3,
    name: 'Peter Ndugu',
    email: 'peter.ndugu@company.com',
    branch: 'Arusha',
    capacity: 20,
    active: true,
    products: ['Motor', 'Marine', 'Property'],
  },
  {
    id: 4,
    name: 'Ali Hassan',
    email: 'ali.hassan@company.com',
    branch: 'Zanzibar',
    capacity: 20,
    active: true,
    products: ['Marine', 'Bonds'],
  },
]

const initialUsers = [
  { id: 1, name: 'James Mwangi', email: 'james.mwangi@company.com', role: 'Manager', status: 'Active' },
  { id: 2, name: 'Grace Temba', email: 'grace.temba@company.com', role: 'Underwriter', status: 'Active' },
  { id: 3, name: 'System Bot', email: 'automation@company.com', role: 'Automation', status: 'Active' },
]

const tabs = [
  { key: 'underwriters', label: 'Underwriters', icon: Users },
  { key: 'system', label: 'System Settings', icon: Sliders },
  { key: 'users', label: 'User Management', icon: UserCog },
]

export default function Settings() {
  const location = useLocation()
  const navigate = useNavigate()
  const activeTab = useMemo(() => {
    const last = location.pathname.split('/').filter(Boolean).at(-1)
    return ['underwriters', 'system', 'users'].includes(last) ? last : 'underwriters'
  }, [location.pathname])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">
          Configure assignment rules, automation behavior, and user access.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-1 flex flex-wrap gap-1">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => navigate(`/settings/${key}`)}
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

      {activeTab === 'underwriters' && <UnderwriterSettings />}
      {activeTab === 'system' && <SystemSettings />}
      {activeTab === 'users' && <UserSettings />}
    </div>
  )
}

function UnderwriterSettings() {
  const [underwriters, setUnderwriters] = useState(initialUnderwriters)
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState(null)

  function startEdit(underwriter) {
    setEditingId(underwriter.id)
    setDraft({ ...underwriter })
  }

  function saveEdit() {
    setUnderwriters((items) =>
      items.map((item) => (item.id === editingId ? draft : item)),
    )
    setEditingId(null)
    setDraft(null)
  }

  function toggleProduct(product) {
    setDraft((current) => {
      const products = current.products.includes(product)
        ? current.products.filter((item) => item !== product)
        : [...current.products, product]
      return { ...current, products }
    })
  }

  return (
    <Panel title="Underwriter Configuration" action={<PrimaryButton icon={Plus}>Add Underwriter</PrimaryButton>}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              {['Name', 'Branch', 'Capacity', 'Product Classes', 'Status', 'Actions'].map((heading) => (
                <th key={heading} className="text-left py-3 px-3 text-xs font-medium text-slate-500 uppercase tracking-wide">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {underwriters.map((underwriter) => {
              const isEditing = editingId === underwriter.id
              const item = isEditing ? draft : underwriter

              return (
                <tr key={underwriter.id} className="border-b border-slate-100">
                  <td className="py-3 px-3">
                    {isEditing ? (
                      <Field value={item.name} onChange={(value) => setDraft({ ...item, name: value })} />
                    ) : (
                      <div>
                        <div className="font-medium text-slate-800">{item.name}</div>
                        <div className="text-xs text-slate-500">{item.email}</div>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    {isEditing ? (
                      <Field value={item.branch} onChange={(value) => setDraft({ ...item, branch: value })} />
                    ) : (
                      item.branch
                    )}
                  </td>
                  <td className="py-3 px-3">
                    {isEditing ? (
                      <input
                        type="number"
                        value={item.capacity}
                        onChange={(event) => setDraft({ ...item, capacity: Number(event.target.value) })}
                        className="w-20 px-2 py-1.5 rounded-lg border border-slate-200"
                      />
                    ) : (
                      `${item.capacity} tasks`
                    )}
                  </td>
                  <td className="py-3 px-3">
                    {isEditing ? (
                      <div className="flex flex-wrap gap-1.5">
                        {PRODUCT_CLASSES.map((product) => (
                          <button
                            key={product}
                            onClick={() => toggleProduct(product)}
                            className={`px-2 py-1 rounded-full text-xs ${
                              item.products.includes(product)
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {product}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {item.products.map((product) => (
                          <span key={product} className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs">
                            {product}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <button
                      onClick={() =>
                        isEditing
                          ? setDraft({ ...item, active: !item.active })
                          : setUnderwriters((items) =>
                              items.map((candidate) =>
                                candidate.id === item.id
                                  ? { ...candidate, active: !candidate.active }
                                  : candidate,
                              ),
                            )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        item.active
                          ? 'bg-green-100 text-green-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {item.active ? <Eye size={12} /> : <EyeOff size={12} />}
                      {item.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="py-3 px-3">
                    {isEditing ? (
                      <div className="flex gap-2">
                        <IconButton label="Save" onClick={saveEdit} icon={Check} />
                        <IconButton label="Cancel" onClick={() => setEditingId(null)} icon={X} />
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <IconButton label="Edit" onClick={() => startEdit(underwriter)} icon={Edit2} />
                        <IconButton label="Delete" onClick={() => {}} icon={Trash2} danger />
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

function SystemSettings() {
  const [settings, setSettings] = useState({
    botInterval: 30,
    escalationHours: 48,
    autoAssign: true,
    emailAlerts: true,
    requireManagerApproval: true,
    workingDaysOnly: true,
  })

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Panel title="Automation Rules">
        <div className="space-y-4">
          <NumberSetting
            label="Bot run interval"
            suffix="minutes"
            value={settings.botInterval}
            onChange={(value) => setSettings({ ...settings, botInterval: value })}
          />
          <NumberSetting
            label="Escalation threshold"
            suffix="working hours"
            value={settings.escalationHours}
            onChange={(value) => setSettings({ ...settings, escalationHours: value })}
          />
          <Toggle
            label="Auto-assign new risk notes"
            checked={settings.autoAssign}
            onChange={() => setSettings({ ...settings, autoAssign: !settings.autoAssign })}
          />
          <Toggle
            label="Use working days only for SLA"
            checked={settings.workingDaysOnly}
            onChange={() => setSettings({ ...settings, workingDaysOnly: !settings.workingDaysOnly })}
          />
        </div>
      </Panel>

      <Panel title="Notification and Control">
        <div className="space-y-4">
          <Toggle
            label="Email alerts for escalations"
            checked={settings.emailAlerts}
            onChange={() => setSettings({ ...settings, emailAlerts: !settings.emailAlerts })}
          />
          <Toggle
            label="Manager approval before reassignment"
            checked={settings.requireManagerApproval}
            onChange={() =>
              setSettings({
                ...settings,
                requireManagerApproval: !settings.requireManagerApproval,
              })
            }
          />
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 flex gap-2">
            <AlertTriangle size={18} className="mt-0.5 flex-shrink-0" />
            Changes here affect automation scheduling and escalation behavior.
          </div>
          <PrimaryButton icon={Save}>Save System Settings</PrimaryButton>
        </div>
      </Panel>
    </div>
  )
}

function UserSettings() {
  const [users, setUsers] = useState(initialUsers)

  return (
    <Panel title="User Management" action={<PrimaryButton icon={Plus}>Invite User</PrimaryButton>}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              {['User', 'Role', 'Status', 'Security', 'Actions'].map((heading) => (
                <th key={heading} className="text-left py-3 px-3 text-xs font-medium text-slate-500 uppercase tracking-wide">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-slate-100">
                <td className="py-3 px-3">
                  <div className="font-medium text-slate-800">{user.name}</div>
                  <div className="text-xs text-slate-500">{user.email}</div>
                </td>
                <td className="py-3 px-3">
                  <select
                    value={user.role}
                    onChange={(event) =>
                      setUsers((items) =>
                        items.map((item) =>
                          item.id === user.id ? { ...item, role: event.target.value } : item,
                        ),
                      )
                    }
                    className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  >
                    <option>Manager</option>
                    <option>Underwriter</option>
                    <option>Automation</option>
                    <option>Viewer</option>
                  </select>
                </td>
                <td className="py-3 px-3">
                  <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                    <Shield size={14} className="text-blue-600" />
                    MFA enabled
                  </span>
                </td>
                <td className="py-3 px-3">
                  <div className="flex gap-2">
                    <IconButton label="Edit" onClick={() => {}} icon={Edit2} />
                    <IconButton label="Delete" onClick={() => {}} icon={Trash2} danger />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

function Panel({ title, action, children }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200">
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
        <h2 className="font-semibold text-slate-800">{title}</h2>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}

function Field({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full px-2 py-1.5 rounded-lg border border-slate-200"
    />
  )
}

function NumberSetting({ label, suffix, value, onChange }) {
  return (
    <label className="flex items-center justify-between gap-4">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-24 px-3 py-2 rounded-lg border border-slate-200 text-right"
        />
        <span className="text-xs text-slate-500 w-24">{suffix}</span>
      </div>
    </label>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <button
      onClick={onChange}
      className="w-full flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-3 text-left hover:bg-slate-50"
    >
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <span
        className={`relative h-6 w-11 rounded-full transition-colors ${
          checked ? 'bg-blue-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </span>
    </button>
  )
}

function PrimaryButton({ icon: Icon, children }) {
  return (
    <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
      <Icon size={16} />
      {children}
    </button>
  )
}

function IconButton({ label, onClick, icon: Icon, danger = false }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition-colors ${
        danger
          ? 'border-red-200 text-red-700 hover:bg-red-50'
          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
      }`}
      aria-label={label}
      title={label}
    >
      <Icon size={14} />
    </button>
  )
}
