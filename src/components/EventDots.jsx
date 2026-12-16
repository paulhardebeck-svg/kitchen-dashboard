import { personStyle } from '../config/people.js'

// One dot per person with events that day (gray for shared ones), max 3.
export default function EventDots({ events }) {
  const people = [...new Set(events.map((e) => e.who ?? ''))].slice(0, 3)
  const label = events.length === 1 ? '1 event' : `${events.length} events`
  return (
    <span className="dots" aria-label={events.length ? label : undefined}>
      {people.map((who) => (
        <span key={who || 'shared'} className="dot person" style={personStyle(who)} />
      ))}
    </span>
  )
}
