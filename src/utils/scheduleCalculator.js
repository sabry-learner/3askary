/**
 * حساب جدول الشفتات والإجازات
 *
 * الدورة الافتراضية: 14 يوم خدمة + 7 أيام إجازة
 * يمكن تعديل عدد أيام الخدمة والإجازة من الواجهة
 */

import { parseLocalDate, addDays, daysBetween, toLocalDateString } from './dateHelpers'

/**
 * يبني قائمة الفترات (خدمة / إجازة) من تاريخ البداية حتى النهاية
 * @param {string} returnDateStr - تاريخ الرجوع من الإجازة (YYYY-MM-DD)
 * @param {string} endDateStr - نهاية الخدمة (YYYY-MM-DD)
 * @param {number} dutyDays - عدد أيام الخدمة في الدورة
 * @param {number} leaveDays - عدد أيام الإجازة في الدورة
 * @returns {Array<{type: 'duty'|'leave', start: Date, end: Date, days: number}>}
 */
export function buildSchedule(returnDateStr, endDateStr, dutyDays = 14, leaveDays = 7) {
  const start = parseLocalDate(returnDateStr)
  const end = parseLocalDate(endDateStr)
  const periods = []

  let current = new Date(start)
  let isDuty = true // أول فترة بعد الرجوع = خدمة

  while (current < end) {
    const periodLength = isDuty ? dutyDays : leaveDays
    let periodEnd = addDays(current, periodLength)

    // لو الفترة هتعدي نهاية الخدمة، نقصّرها
    if (periodEnd > end) {
      periodEnd = new Date(end)
    }

    const actualDays = daysBetween(current, periodEnd)
    if (actualDays <= 0) break

    periods.push({
      type: isDuty ? 'duty' : 'leave',
      start: new Date(current),
      end: new Date(periodEnd),
      days: actualDays,
      startStr: toLocalDateString(current),
      endStr: toLocalDateString(periodEnd),
    })

    current = new Date(periodEnd)
    isDuty = !isDuty
  }

  return periods
}

/**
 * يحسب الإحصائيات من الجدول والتاريخ الحالي
 */
export function calculateStats(periods, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  let remainingDutyDays = 0
  let remainingLeaveDays = 0
  let remainingShifts = 0      // عدد فترات الخدمة المتبقية (بما فيها الحالية لو لسه فيها)
  let remainingLeaves = 0      // عدد فترات الإجازة المتبقية
  let currentPeriod = null
  let nextPeriod = null

  for (let i = 0; i < periods.length; i++) {
    const p = periods[i]
    const periodStart = new Date(p.start.getFullYear(), p.start.getMonth(), p.start.getDate())
    const periodEnd = new Date(p.end.getFullYear(), p.end.getMonth(), p.end.getDate())

    // الفترة انتهت خلاص
    if (periodEnd <= today) continue

    // الفترة الحالية (بدأت أو هتبدأ النهاردة أو لسه جاية)
    if (periodStart <= today && periodEnd > today) {
      currentPeriod = p
      const remainingInPeriod = daysBetween(today, periodEnd)
      if (p.type === 'duty') {
        remainingDutyDays += remainingInPeriod
        remainingShifts += 1
      } else {
        remainingLeaveDays += remainingInPeriod
        remainingLeaves += 1
      }
    }
    // فترات مستقبلية كاملة
    else if (periodStart > today) {
      if (!nextPeriod) nextPeriod = p
      if (p.type === 'duty') {
        remainingDutyDays += p.days
        remainingShifts += 1
      } else {
        remainingLeaveDays += p.days
        remainingLeaves += 1
      }
    }
  }

  return {
    remainingDutyDays,
    remainingLeaveDays,
    remainingShifts,
    remainingLeaves,
    currentPeriod,
    nextPeriod,
    totalRemainingDays: remainingDutyDays + remainingLeaveDays,
  }
}

/**
 * يحدد حالة اليوم الحالي
 */
export function getTodayStatus(periods, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  for (const p of periods) {
    const start = new Date(p.start.getFullYear(), p.start.getMonth(), p.start.getDate())
    const end = new Date(p.end.getFullYear(), p.end.getMonth(), p.end.getDate())

    if (today >= start && today < end) {
      const daysLeftInPeriod = daysBetween(today, end)
      return {
        type: p.type,
        daysLeftInPeriod,
        period: p,
        message:
          p.type === 'duty'
            ? `أنت في الخدمة دلوقتي — فاضل ${daysLeftInPeriod} يوم في الشفت ده`
            : `أنت في الإجازة دلوقتي — فاضل ${daysLeftInPeriod} يوم إجازة`,
      }
    }
  }

  // لو قبل أول فترة
  if (periods.length > 0) {
    const first = periods[0]
    const firstStart = new Date(first.start.getFullYear(), first.start.getMonth(), first.start.getDate())
    if (today < firstStart) {
      const daysUntil = daysBetween(today, firstStart)
      return {
        type: 'before',
        daysLeftInPeriod: daysUntil,
        period: null,
        message: `لسه في إجازة — هترجع الخدمة بعد ${daysUntil} يوم`,
      }
    }
  }

  return {
    type: 'finished',
    daysLeftInPeriod: 0,
    period: null,
    message: 'خلصت الخدمة 🎖️',
  }
}
