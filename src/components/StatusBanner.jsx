const ICONS = {
  duty: '🪖',
  leave: '🏠',
  before: '⏳',
  finished: '🎖️',
}

export default function StatusBanner({ status }) {
  const type = status?.type ?? 'before'
  const message = status?.message ?? 'جاري التحميل...'

  return (
    <div className={`status-banner status-banner--${type}`}>
      <span className="status-banner__icon">{ICONS[type]}</span>
      <span>{message}</span>
    </div>
  )
}
