import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { getApplicationById, deleteApplication, updateStatus } from '../api/applicationApi'
import StatusBadge, { STATUS_CONFIG } from '../components/StatusBadge'
import FileUpload from '../components/FileUpload'
import { getDownloadUrl } from '../api/applicationApi'

const STATUSES = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']

export default function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [app, setApp] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const res = await getApplicationById(id)
      setApp(res.data)
    } catch {
      navigate('/applications')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Delete this application?')) return
    await deleteApplication(id)
    navigate('/applications')
  }

  const handleStatusChange = async (status) => {
    const res = await updateStatus(id, status)
    setApp(res.data)
  }

  if (loading) return (
    <div className="flex justify-center py-24">
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )
  if (!app) return null

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-6 fade-up">

      {/* Back */}
      <Link to="/applications" className="text-sm text-ink-500 hover:text-ink-800 flex items-center gap-1">
        ← Back to Applications
      </Link>

      {/* Hero card */}
      <div className="card p-7">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-xl bg-ink-100 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-ink-600">
                {app.company?.[0]?.toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-ink-900 tracking-tight">{app.role}</h1>
              <p className="text-ink-500 text-lg font-medium mt-0.5">{app.company}</p>
              {app.location && (
                <p className="text-ink-400 text-sm mt-1">{app.location}</p>
              )}
              <div className="mt-3">
                <StatusBadge status={app.status} size="lg" />
              </div>
            </div>
          </div>

          <div className="flex gap-2 flex-shrink-0">
            <Link to={`/applications/${id}/edit`} className="btn-secondary text-sm">
              Edit
            </Link>
            <button onClick={handleDelete} className="px-4 py-2 rounded text-sm font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
              Delete
            </button>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-ink-100 pt-5">
          <div>
            <p className="text-xs text-ink-400 uppercase tracking-wider mb-1">Applied</p>
            <p className="text-sm font-semibold text-ink-800 font-mono">
              {app.appliedDate ? format(new Date(app.appliedDate), 'MMM d, yyyy') : '—'}
            </p>
          </div>
          {app.salary && (
            <div>
              <p className="text-xs text-ink-400 uppercase tracking-wider mb-1">Salary</p>
              <p className="text-sm font-semibold text-ink-800">{app.salary}</p>
            </div>
          )}
          {app.jobUrl && (
            <div className="sm:col-span-2">
              <p className="text-xs text-ink-400 uppercase tracking-wider mb-1">Job Link</p>
              <a href={app.jobUrl} target="_blank" rel="noreferrer"
                className="text-sm text-accent hover:underline truncate block">
                {app.jobUrl}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Status updater */}
      <div className="card p-6">
        <h2 className="font-bold text-ink-800 mb-4">Update Status</h2>
        <div className="flex gap-2 flex-wrap">
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                app.status === s
                  ? 'bg-ink-900 text-white border-ink-900 scale-105'
                  : 'border-ink-200 text-ink-600 hover:border-ink-400 hover:bg-ink-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      {app.notes && (
        <div className="card p-6">
          <h2 className="font-bold text-ink-800 mb-3">Notes</h2>
          <p className="text-sm text-ink-600 leading-relaxed whitespace-pre-wrap">{app.notes}</p>
        </div>
      )}

      {/* Documents */}
      <div className="card p-6">
        <h2 className="font-bold text-ink-800 mb-5">Documents</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FileUpload
            appId={app.id}
            fileType="resume"
            currentFileName={app}
            onUploaded={(updated) => setApp(updated)}
          />
          <FileUpload
            appId={app.id}
            fileType="cover"
            currentFileName={app}
            onUploaded={(updated) => setApp(updated)}
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="card p-6">
        <h2 className="font-bold text-ink-800 mb-3">Timeline</h2>
        <div className="text-xs text-ink-400 font-mono space-y-1">
          <p>Created: {app.createdAt ? format(new Date(app.createdAt), 'MMM d, yyyy h:mm a') : '—'}</p>
          <p>Updated: {app.updatedAt ? format(new Date(app.updatedAt), 'MMM d, yyyy h:mm a') : '—'}</p>
        </div>
      </div>
    </div>
  )
}
