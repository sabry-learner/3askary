import { toLocalDateString } from '../utils/dateHelpers'

function formatDate(date) {
  return date.toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function Timeline({ periods }) {
  const today = toLocalDateString(new Date())

  return (
    <section className="timeline">
      <h2 className="timeline__title">📋 جدول المشاريع والإجازات</h2>

      {periods.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>
          مفيش فترات محسوبة — راجع الإعدادات
        </p>
      ) : (
        <div className="timeline__list">
          {periods.map((p, i) => {
            const isPast = p.endStr <= today
            const isCurrent = p.startStr <= today && p.endStr > today

            return (
              <div
                key={`${p.startStr}-${i}`}
                className={`period ${isPast ? 'period--past' : ''} ${isCurrent ? 'period--current' : ''}`}
              >
                <span
                  className={`period__badge period__badge--${p.type}`}
                >
                  {p.type === 'duty' ? 'خدمة' : 'إجازة'}
                </span>
                <span className="period__dates">
                  {formatDate(p.start)} → {formatDate(p.end)}
                  {isCurrent && '  ← الحالي'}
                </span>
                <span className="period__days">{p.days} يوم</span>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
