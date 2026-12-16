// Small date helpers. All work in the browser's local time.

export function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function addDays(date, days) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

// Monday of the week `date` is in (weeks run Monday to Sunday, as on the wall).
export function startOfWeek(date) {
  const d = startOfDay(date)
  return addDays(d, -((d.getDay() + 6) % 7))
}

export function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function formatTime(date) {
  return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export function weekdayShort(date) {
  return date.toLocaleDateString(undefined, { weekday: 'short' })
}

export function weekdayLong(date) {
  return date.toLocaleDateString(undefined, { weekday: 'long' })
}
