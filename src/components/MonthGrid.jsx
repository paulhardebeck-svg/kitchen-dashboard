import { addDays, sameDay, startOfWeek } from '../utils/dates.js'
import EventDots from './EventDots.jsx'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// This month as weeks of Monday–Sunday, with whose-event dots on each day.
export default function MonthGrid({ now, events }) {
  const first = new Date(now.getFullYear(), now.getMonth(), 1)
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  const start = startOfWeek(first)
  const days = []
  for (let d = start; d <= last || days.length % 7; d = addDays(d, 1)) days.push(d)

  return (
    <div className="month">
      <p className="month-name">
        {now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
      </p>
      <div className="month-grid">
        {WEEKDAYS.map((name) => (
          <span key={name} className="month-weekday" aria-hidden="true">
            {name}
          </span>
        ))}
        {days.map((day) => {
          const classes = ['month-day']
          if (day.getMonth() !== now.getMonth()) classes.push('outside')
          if (sameDay(day, now)) classes.push('today')
          return (
            <div key={day.toISOString()} className={classes.join(' ')}>
              <span className="month-day-num">{day.getDate()}</span>
              <EventDots events={events.filter((e) => sameDay(e.start, day))} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
