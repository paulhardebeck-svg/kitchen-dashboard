import { addDays, sameDay, startOfWeek, weekdayShort } from '../utils/dates.js'
import EventDots from './EventDots.jsx'

// Monday to Sunday of this week; today is filled in. Dots show whose events
// fall on each day.
export default function WeekStrip({ now, events }) {
  const monday = startOfWeek(now)
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i))

  return (
    <ol className="week-strip" aria-label="This week">
      {days.map((day) => {
        const isToday = sameDay(day, now)
        const dayEvents = events.filter((e) => sameDay(e.start, day))
        return (
          <li
            key={day.toISOString()}
            className={isToday ? 'week-day today' : 'week-day'}
            aria-current={isToday ? 'date' : undefined}
          >
            <span className="week-day-name">{weekdayShort(day)}</span>
            <span className="week-day-num">{day.getDate()}</span>
            <EventDots events={dayEvents} />
          </li>
        )
      })}
    </ol>
  )
}
