import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createApplication, updateApplication } from '../api/applicationApi'
import FileUpload from './FileUpload'

const STATUSES = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']

const defaultForm = {
  company: '',
  role: '',
  location: '',
  jobUrl: '',
  status: 'APPLIED',
  appliedDate: new Date().toISOString().split('T')[0],
  salary: '',
  notes: '',
}

export default function ApplicationForm({ existing }) {
  const navigate = useNavigate()
  const [form, setForm] = useState(existing ? {
    ...existing,
    appliedDate: existing.appliedDate ?? defaultForm.appliedDate,
  } : defaultForm)
  const [savedApp, setSavedApp] = useState(existing || null)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.company.trim()) errs.company = 'Company is required'
    if (!form.role.trim()) errs.role = 'Role is required'
    if (!form.appliedDate) errs.appliedDate = 'Applied date is required'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    try {
      let res
      if (existing) {
        res = await updateApplication(existing.id, form)
      } else {
        res = await createApplication(form)
      }
      setSavedApp(res.data)
      setSaved(true)
      if (!existing) {
        // Stay on page so user can upload files
      }
    } catch (err) {
      const data = err.response?.data
      if (data && typeof data === 'object') setErrors(data)
      else setErrors({ general: 'Something went wrong. Please try again.' })
    } finally {
      setSaving(false)
    }
  }

  const handleFileUploaded = (updatedApp) => {
    setSavedApp(updatedApp)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.general && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded">
          {errors.general}
        </div>
      )}

      {/* Core fields */}
      <div className="card p-6 space-y-5">
        <h2 className="font-bold text-ink-800 text-lg border-b border-ink-100 pb-3">
          Position Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="label">Company *</label>
            <input
              className={`input ${errors.company ? 'border-red-400' : ''}`}
              placeholder="e.g. Google"
              value={form.company}
              onChange={set('company')}
            />
            {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company}</p>}
          </div>
          <div>
            <label className="label">Role / Position *</label>
            <input
              className={`input ${errors.role ? 'border-red-400' : ''}`}
              placeholder="e.g. Software Engineer"
              value={form.role}
              onChange={set('role')}
            />
            {errors.role && <p className="text-xs text-red-600 mt-1">{errors.role}</p>}
          </div>
          <div>
            <label className="label">Location</label>
            <input className="input" placeholder="e.g. Bangalore, India" value={form.location} onChange={set('location')} />
          </div>
          <div>
            <label className="label">Salary / CTC</label>
            <input className="input" placeholder="e.g. ₹12 LPA" value={form.salary} onChange={set('salary')} />
          </div>
          <div>
            <label className="label">Applied Date *</label>
            <input
              type="date"
              className={`input ${errors.appliedDate ? 'border-red-400' : ''}`}
              value={form.appliedDate}
              onChange={set('appliedDate')}
            />
            {errors.appliedDate && <p className="text-xs text-red-600 mt-1">{errors.appliedDate}</p>}
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input" value={form.status} onChange={set('status')}>
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label">Job URL</label>
            <input className="input" placeholder="https://..." value={form.jobUrl} onChange={set('jobUrl')} />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Notes</label>
            <textarea
              className="input resize-none"
              rows={4}
              placeholder="Recruiter contact, interview tips, referrals…"
              value={form.notes}
              onChange={set('notes')}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
          {saving && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          {saving ? 'Saving…' : existing ? 'Save Changes' : 'Create Application'}
        </button>
        <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
          Cancel
        </button>
        {saved && !existing && (
          <span className="text-sm text-green-600 font-medium">✓ Saved! Now upload your files below.</span>
        )}
      </div>

      {/* File uploads — shown after application is created */}
      {savedApp?.id && (
        <div className="card p-6 space-y-6">
          <h2 className="font-bold text-ink-800 text-lg border-b border-ink-100 pb-3">
            Documents
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FileUpload
              appId={savedApp.id}
              fileType="resume"
              currentFileName={savedApp}
              onUploaded={handleFileUploaded}
            />
            <FileUpload
              appId={savedApp.id}
              fileType="cover"
              currentFileName={savedApp}
              onUploaded={handleFileUploaded}
            />
          </div>
          {(saved || existing) && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/applications')}
                className="btn-primary"
              >
                Done — View All Applications
              </button>
            </div>
          )}
        </div>
      )}
    </form>
  )
}
