import { person, personStyle } from '../config/people.js'
import { formatTime } from '../utils/dates.js'
import Avatar from './Avatar.jsx'

// time · title · avatar, tinted with the person's color (gray if shared).
export default function EventRow({ event }) {
  const name = person(event.who).name
  return (
    <li className="event-row person" style={personStyle(event.who)}>
      <span className="event-time">{event.allDay ? 'All day' : formatTime(event.start)}</span>
      <span className="event-title">{event.title}</span>
      {name ? <Avatar who={event.who} size="md" labelled /> : <span className="avatar-spacer" />}
    </li>
  )
}
