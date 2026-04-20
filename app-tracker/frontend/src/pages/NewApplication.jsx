import ApplicationForm from '../components/ApplicationForm'

export default function NewApplication() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-ink-900 tracking-tight">New Application</h1>
        <p className="text-ink-500 text-sm mt-1">Fill in the details for the job you applied to.</p>
      </div>
      <ApplicationForm />
    </div>
  )
}
