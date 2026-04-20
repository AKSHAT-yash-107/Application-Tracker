import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getApplications } from '../api/applicationApi'
import ApplicationCard from '../components/ApplicationCard'

const STATUSES = ['ALL', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']

export default function ApplicationList() {
  const [apps, setApps] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      if (filter !== 'ALL') params.status = filter
      if (search.trim()) params.search = search.trim()
      const res = await getApplications(params)
      setApps(res.data)
    } catch (err) {
      console.error('Failed to load applications', err)
    } finally {
      setLoading(false)
    }
  }, [filter, search])

  useEffect(() => {
    const t = setTimeout(load, search ? 350 : 0)
    return () => clearTimeout(t)
  }, [load, search])

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-ink-900 tracking-tight">Applications</h1>
          <p className="text-ink-500 text-sm mt-1">{apps.length} result{apps.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/applications/new" className="btn-primary self-start sm:self-auto">
          + New Application
        </Link>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
          </svg>
          <input
            className="input pl-9"
            placeholder="Search by company or role…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-2 rounded text-xs font-semibold transition-colors ${
                filter === s
                  ? 'bg-ink-900 text-white'
                  : 'bg-white border border-ink-200 text-ink-600 hover:border-ink-400'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-7 h-7 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : apps.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-ink-400 text-lg mb-2">No applications found.</p>
          <p className="text-ink-300 text-sm mb-6">
            {search || filter !== 'ALL' ? 'Try clearing filters.' : 'Start by adding your first application.'}
          </p>
          {!search && filter === 'ALL' && (
            <Link to="/applications/new" className="btn-primary inline-block">
              Add Application
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map((app, i) => (
            <div key={app.id} style={{ animationDelay: `${i * 40}ms` }}>
              <ApplicationCard app={app} onRefresh={load} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
