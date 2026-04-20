export default function StatCard({ label, value, color = 'ink', icon }) {
  const colorMap = {
    ink:    'bg-ink-800 text-white',
    blue:   'bg-blue-50 text-blue-700 border border-blue-200',
    amber:  'bg-amber-50 text-amber-700 border border-amber-200',
    green:  'bg-green-50 text-green-700 border border-green-200',
    red:    'bg-red-50 text-red-700 border border-red-200',
    accent: 'bg-accent text-white',
  }

  return (
    <div className={`rounded-xl p-5 ${colorMap[color]} fade-up`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">{label}</p>
          <p className="text-4xl font-bold">{value ?? '—'}</p>
        </div>
        {icon && <span className="text-2xl opacity-60">{icon}</span>}
      </div>
    </div>
  )
}
