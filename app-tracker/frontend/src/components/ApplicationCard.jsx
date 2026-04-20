import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import StatusBadge from './StatusBadge'
import { updateStatus, deleteApplication } from '../api/applicationApi'

const STATUSES = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']

export default function ApplicationCard({ app, onRefresh }) {
  const handleStatusChange = async (e) => {
    try {
      await updateStatus(app.id, e.target.value)
      onRefresh()
    } catch (err) {
      console.error('Status update failed', err)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`Delete application for ${app.role} at ${app.company}?`)) return
    try {
      await deleteApplication(app.id)
      onRefresh()
    } catch (err) {
      console.error('Delete failed', err)
    }
  }

  return (
    <div className="card p-5 hover:shadow-md transition-shadow duration-200 fade-up group">
      <div className="flex items-start justify-between gap-3">
        {/* Left: company initial */}
        <div className="w-11 h-11 rounded-lg bg-ink-100 flex items-center justify-center flex-shrink-0">
          <span className="text-lg font-bold text-ink-600">
            {app.company?.[0]?.toUpperCase() ?? '?'}
          </span>
        </div>

        {/* Center: info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-ink-900 text-base truncate">{app.role}</h3>
            <StatusBadge status={app.status} />
          </div>
          <p className="text-sm text-ink-500 mt-0.5">{app.company}</p>
          {app.location && (
            <p className="text-xs text-ink-400 mt-1 flex items-center gap-1">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                <path d="M6 0C4.07 0 2.5 1.57 2.5 3.5c0 2.63 3.5 7.5 3.5 7.5s3.5-4.87 3.5-7.5C9.5 1.57 7.93 0 6 0zm0 4.75a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z"/>
              </svg>
              {app.location}
            </p>
          )}
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className="text-xs text-ink-400 font-mono">
              {app.appliedDate ? format(new Date(app.appliedDate), 'MMM d, yyyy') : 'No date'}
            </span>
            {app.salary && (
              <span className="text-xs text-ink-500 font-medium">{app.salary}</span>
            )}
            {app.resumeFileName && (
              <span className="text-xs text-green-600 flex items-center gap-1">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M2 1h6l3 3v7H2V1zm6 0v3h3"/>
                </svg>
                Resume
              </span>
            )}
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <select
            value={app.status}
            onChange={handleStatusChange}
            className="text-xs border border-ink-200 rounded px-2 py-1 bg-white text-ink-700 focus:outline-none focus:border-accent cursor-pointer"
          >
            {STATUSES.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="flex gap-1">
            <Link
              to={`/applications/${app.id}`}
              className="btn-ghost text-xs px-2.5 py-1"
            >
              View
            </Link>
            <Link
              to={`/applications/${app.id}/edit`}
              className="btn-ghost text-xs px-2.5 py-1"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="text-xs px-2.5 py-1 rounded text-red-500 hover:bg-red-50 transition-colors"
            >
              Del
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
