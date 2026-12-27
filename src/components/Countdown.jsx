import { useCountdown } from '../hooks/useCountdown'
import { formatArabicDuration } from '../utils/dateHelpers'

export default function Countdown({ endDate }) {
  const { years, months, days, hours, minutes, seconds, totalDays, totalHours, isFinished } =
    useCountdown(endDate)

  if (isFinished) {
    return (
      <section className="countdown">
        <p className="countdown__title">نهاية الخدمة</p>
        <div style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>
          🎖️ خلصت الخدمة يا بطل!
        </div>
      </section>
    )
  }

  const durationText = formatArabicDuration({ years, months, days })

  return (
    <section className="countdown">
      <p className="countdown__title">الوقت المتبقي لنهاية الخدمة</p>

      <div className="countdown__grid">
        <div className="countdown__item">
          <div className="countdown__value">{months + years * 12}</div>
          <div className="countdown__label">شهر</div>
        </div>
        <div className="countdown__item">
          <div className="countdown__value">{days}</div>
          <div className="countdown__label">يوم</div>
        </div>
        <div className="countdown__item">
          <div className="countdown__value">{hours}</div>
          <div className="countdown__label">ساعة</div>
        </div>
        <div className="countdown__item">
          <div className="countdown__value">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <div className="countdown__label">دقيقة : ثانية</div>
        </div>
      </div>

      <p className="countdown__total">
        إجمالي:{' '}
        <strong>
          {totalDays.toLocaleString('ar-EG')} يوم · {totalHours.toLocaleString('ar-EG')} ساعة
        </strong>
        <br />
        <span style={{ fontSize: '0.85rem' }}>({durationText})</span>
      </p>
    </section>
  )
}
