import { useMemo } from 'react'
import { eventPersonKey } from '../utils/eventPerson.js'
import { addDays, sameDay, startOfDay, startOfWeek, weekdayLong } from '../utils/dates.js'
import WeekStrip from './WeekStrip.jsx'
import EventRow from './EventRow.jsx'
import MonthGrid from './MonthGrid.jsx'

// The calendar drawn by the app from event data (see CalendarEmbed's TODO).
// Day: week strip + today's events. Week: strip + the rest of this week's
// events by day. Month: a month grid with dots.
export default function NativeCalendar({ view, events, owners, now }) {
  const withPeople = useMemo(
    () =>
      events
        .map((e) => ({ ...e, who: eventPersonKey(e, owners) }))
        .sort((a, b) => a.start - b.start),
    [events, owners],
  )

  if (view === 'MONTH') return <MonthGrid now={now} events={withPeople} />

  const today = startOfDay(now)
  const todays = withPeople.filter((e) => sameDay(e.start, today))

  let body
  if (view === 'WEEK') {
    const weekEnd = addDays(startOfWeek(now), 7)
    const days = []
    for (let d = today; d < weekEnd; d = addDays(d, 1)) {
      const list = withPeople.filter((e) => sameDay(e.start, d))
      if (list.length) days.push({ day: d, list })
    }
    body = days.length ? (
      days.map(({ day, list }) => (
        <section key={day.toISOString()} className="event-day">
          <h3 className="event-day-heading">{sameDay(day, today) ? 'Today' : weekdayLong(day)}</h3>
          <ul className="event-list">
            {list.map((e) => (
              <EventRow key={e.id} event={e} />
            ))}
          </ul>
        </section>
      ))
    ) : (
      <p className="placeholder">Nothing else this week.</p>
    )
  } else {
    body = todays.length ? (
      <ul className="event-list">
        {todays.map((e) => (
          <EventRow key={e.id} event={e} />
        ))}
      </ul>
    ) : (
      <p className="placeholder">Nothing on the calendar today.</p>
    )
  }

  return (
    <div className="native-calendar">
      <WeekStrip now={now} events={withPeople} />
      <div className="event-scroll">{body}</div>
    </div>
  )
}
