const STATUS_CONFIG = {
  APPLIED:   { label: 'Applied',   cls: 'status-applied' },
  INTERVIEW: { label: 'Interview', cls: 'status-interview' },
  OFFER:     { label: 'Offer',     cls: 'status-offer' },
  REJECTED:  { label: 'Rejected',  cls: 'status-rejected' },
  WITHDRAWN: { label: 'Withdrawn', cls: 'status-withdrawn' },
}

export default function StatusBadge({ status, size = 'sm' }) {
  const config = STATUS_CONFIG[status] || { label: status, cls: 'status-withdrawn' }
  const sizeClass = size === 'lg' ? 'text-sm px-3 py-1' : 'text-xs px-2.5 py-0.5'
  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${sizeClass} ${config.cls}`}>
      {config.label}
    </span>
  )
}

export { STATUS_CONFIG }
