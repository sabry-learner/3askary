

export function toLocalDateString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseLocalDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function daysBetween(from, to) {
  const msPerDay = 24 * 60 * 60 * 1000
  const fromMidnight = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const toMidnight = new Date(to.getFullYear(), to.getMonth(), to.getDate())
  return Math.round((toMidnight - fromMidnight) / msPerDay)
}

export function addDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}


export function getRemainingBreakdown(endDate) {
  const now = new Date()
  const end = new Date(endDate)

  if (now >= end) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalDays: 0,
      totalHours: 0,
      isFinished: true,
    }
  }

  let years = end.getFullYear() - now.getFullYear()
  let months = end.getMonth() - now.getMonth()
  let days = end.getDate() - now.getDate()

  if (days < 0) {
    months -= 1
    const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0)
    days += prevMonth.getDate()
  }

  if (months < 0) {
    years -= 1
    months += 12
  }

  const tomorrow = new Date(now)
  tomorrow.setHours(24, 0, 0, 0)
  const msLeftToday = tomorrow - now
  const hours = Math.floor(msLeftToday / (1000 * 60 * 60))
  const minutes = Math.floor((msLeftToday % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((msLeftToday % (1000 * 60)) / 1000)

  const totalMs = end - now
  const totalHours = Math.floor(totalMs / (1000 * 60 * 60))
  const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24))

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalDays,
    totalHours,
    isFinished: false,
  }
}

export function formatArabicDuration({ years, months, days }) {
  const parts = []

  if (years > 0) {
    parts.push(years === 1 ? 'سنة' : years === 2 ? 'سنتين' : `${years} سنين`)
  }
  if (months > 0) {
    parts.push(months === 1 ? 'شهر' : months === 2 ? 'شهرين' : `${months} شهور`)
  }
  if (days > 0 || parts.length === 0) {
    parts.push(days === 1 ? 'يوم' : days === 2 ? 'يومين' : `${days} يوم`)
  }

  return parts.join(' و ')
}
export function getMotivationalMessage(totalDays) {
  if (totalDays <= 0) return 'خلصت الخدمة يا بطل! 🎖️'
  if (totalDays <= 7) return `فاضل ${totalDays} يوم بس... قربت تخلص بالحب 💪`
  if (totalDays <= 30) return `فاضل أقل من شهر بالحب... شد حيلك 🔥`
  if (totalDays <= 90) return `فاضل حوالي ${Math.ceil(totalDays / 30)} شهور بالحب ❤️`
  if (totalDays <= 180) return `فاضل حوالي ${Math.ceil(totalDays / 30)} شهور بالحب... نص الطريق خلص 🌟`
  return `فاضل حوالي ${Math.ceil(totalDays / 30)} شهور بالحب... الطريق طويل بس هتعدي 🦅`
}
