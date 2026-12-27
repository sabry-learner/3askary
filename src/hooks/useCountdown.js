import { useState, useEffect } from 'react'
import { getRemainingBreakdown } from '../utils/dateHelpers'


export function useCountdown(endDateStr) {
  const [breakdown, setBreakdown] = useState(() =>
    getRemainingBreakdown(new Date(endDateStr))
  )

  useEffect(() => {
    const tick = () => {
      setBreakdown(getRemainingBreakdown(new Date(endDateStr)))
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [endDateStr])

  return breakdown
}
