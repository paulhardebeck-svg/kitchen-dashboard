// Big time with a smaller AM/PM, e.g. 9:57 AM. 24-hour locales get no suffix.
export default function Clock({ now }) {
  const parts = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
    .formatToParts(now)
  const period = parts.find((p) => p.type === 'dayPeriod')?.value
  const time = parts
    .filter((p) => p.type !== 'dayPeriod')
    .map((p) => p.value)
    .join('')
    .trim()

  return (
    <time className="clock" dateTime={now.toISOString()}>
      {time}
      {period && <span className="clock-period">{period}</span>}
    </time>
  )
}
