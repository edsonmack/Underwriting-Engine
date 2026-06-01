import { useNavigate } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="text-6xl font-bold text-slate-200">404</div>
      <div className="text-sm text-slate-500">Page not found</div>
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
      >
        <Home size={15} />
        Back to dashboard
      </button>
    </div>
  )
}
