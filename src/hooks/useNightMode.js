import { useEffect } from 'react'
import useNow from './useNow.js'

// Night mode runs from 8pm until 6am.
const NIGHT_STARTS = 20
const NIGHT_ENDS = 6

export function isNight(date) {
  const hour = date.getHours()
  return hour >= NIGHT_STARTS || hour < NIGHT_ENDS
}

// Sets data-theme="night" or "day" on <html> so the whole page, background
// included, switches colors. Checks once a minute.
export default function useNightMode() {
  const night = isNight(useNow(60 * 1000))

  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'night' : 'day'
  }, [night])

  return night
}
