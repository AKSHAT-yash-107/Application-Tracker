import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStats, getApplications } from '../api/applicationApi'
import StatCard from '../components/StatCard'
import ApplicationCard from '../components/ApplicationCard'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const [statsRes, appsRes] = await Promise.all([getStats(), getApplications()])
      setStats(statsRes.data)
      setRecent(appsRes.data.slice(0, 5))
    } catch (err) {
      console.error('Failed to load dashboard', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const pct = (key) => stats?.total ? Math.round((stats[key] / stats.total) * 100) : 0

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">

      {/* Hero */}
      <div className="fade-up">
        <h1 className="text-3xl font-extrabold text-ink-900 tracking-tight">
          Job Search Overview
        </h1>
        <p className="text-ink-500 mt-1 text-sm">
          Track your applications, monitor progress, land the job.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="col-span-2 md:col-span-3 lg:col-span-2">
          <StatCard label="Total Applied" value={stats?.total} color="ink" />
        </div>
        <StatCard label="Applied" value={stats?.applied} color="blue" />
        <StatCard label="Interviews" value={stats?.interview} color="amber" />
        <StatCard label="Offers" value={stats?.offer} color="green" />
        <StatCard label="Rejected" value={stats?.rejected} color="red" />
      </div>

      {/* Funnel bar */}
      {stats?.total > 0 && (
        <div className="card p-6 fade-up">
          <h2 className="text-sm font-semibold text-ink-500 uppercase tracking-widest mb-4">
            Pipeline
          </h2>
          <div className="space-y-3">
            {[
              { key: 'applied',   label: 'Applied',   bg: 'bg-blue-400' },
              { key: 'interview', label: 'Interview',  bg: 'bg-amber-400' },
              { key: 'offer',     label: 'Offer',      bg: 'bg-green-500' },
              { key: 'rejected',  label: 'Rejected',   bg: 'bg-red-400' },
              { key: 'withdrawn', label: 'Withdrawn',  bg: 'bg-ink-300' },
            ].map(({ key, label, bg }) => (
              <div key={key} className="flex items-center gap-3">
                <span className="text-xs text-ink-500 w-20 text-right">{label}</span>
                <div className="flex-1 bg-ink-100 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${bg} transition-all duration-700`}
                    style={{ width: `${pct(key)}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-ink-500 w-10">{pct(key)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent applications */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-ink-800 text-lg">Recent Applications</h2>
          <Link to="/applications" className="text-sm text-accent hover:underline font-semibold">
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-ink-400 mb-4">No applications yet.</p>
            <Link to="/applications/new" className="btn-primary inline-block">
              Add your first application
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recent.map(app => (
              <ApplicationCard key={app.id} app={app} onRefresh={load} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
