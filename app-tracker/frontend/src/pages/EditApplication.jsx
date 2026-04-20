import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getApplicationById } from '../api/applicationApi'
import ApplicationForm from '../components/ApplicationForm'

export default function EditApplication() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [app, setApp] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getApplicationById(id)
      .then(res => setApp(res.data))
      .catch(() => navigate('/applications'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="flex justify-center py-24">
      <div className="w-7 h-7 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-2">
        <Link to={`/applications/${id}`} className="text-sm text-ink-400 hover:text-ink-700">
          ← Back to Detail
        </Link>
      </div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-ink-900 tracking-tight">Edit Application</h1>
        <p className="text-ink-500 text-sm mt-1">{app.role} @ {app.company}</p>
      </div>
      <ApplicationForm existing={app} />
    </div>
  )
}
