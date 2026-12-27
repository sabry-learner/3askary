import { useState, useMemo, useCallback } from 'react'
import { buildSchedule, calculateStats, getTodayStatus } from '../utils/scheduleCalculator'

const STORAGE_KEY = 'army-service-settings'

const DEFAULTS = {
  serviceStart: '2026-12-01',
  serviceEnd: '2027-12-01',
  returnDate: '2026-12-31',
  dutyDays: 14,
  leaveDays: 7,
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return { ...DEFAULTS, ...JSON.parse(raw) }
    }
  } catch {
   
  }
  return { ...DEFAULTS }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {

  }
}

export function useSchedule() {
  const [settings, setSettings] = useState(loadSettings)

  const updateSettings = useCallback((partial) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial }
      saveSettings(next)
      return next
    })
  }, [])

  const periods = useMemo(
    () =>
      buildSchedule(
        settings.returnDate,
        settings.serviceEnd,
        settings.dutyDays,
        settings.leaveDays
      ),
    [settings.returnDate, settings.serviceEnd, settings.dutyDays, settings.leaveDays]
  )

  const stats = useMemo(() => calculateStats(periods), [periods])
  const todayStatus = useMemo(() => getTodayStatus(periods), [periods])

  return {
    settings,
    updateSettings,
    periods,
    stats,
    todayStatus,
  }
}
