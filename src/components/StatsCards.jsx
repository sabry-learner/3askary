export default function StatsCards({ stats }) {
  const cards = [
    {
      icon: '🪖',
      value: stats.remainingShifts,
      label: 'مشروع متبقي',
      className: 'stat-card__value--shifts',
    },
    {
      icon: '📅',
      value: stats.remainingDutyDays,
      label: 'يوم خدمة متبقي',
      className: 'stat-card__value--duty',
    },
    {
      icon: '🏠',
      value: stats.remainingLeaves,
      label: 'إجازة متبقية',
      className: 'stat-card__value--leave',
    },
    {
      icon: '🌴',
      value: stats.remainingLeaveDays,
      label: 'يوم إجازة متبقي',
      className: 'stat-card__value--leave',
    },
  ]

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <div className="stat-card__icon">{card.icon}</div>
          <div className={`stat-card__value ${card.className}`}>
            {card.value.toLocaleString('ar-EG')}
          </div>
          <div className="stat-card__label">{card.label}</div>
        </div>
      ))}
    </div>
  )
}
