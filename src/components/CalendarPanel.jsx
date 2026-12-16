import Panel from './Panel.jsx'
import CalendarViewToggle from './CalendarViewToggle.jsx'
import CalendarEmbed from './CalendarEmbed.jsx'
import NativeCalendar from './NativeCalendar.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import useNow from '../hooks/useNow.js'
import { FEATURES } from '../config/features.js'
import { EXTRAS } from '../data/extras.js'
import { CALENDAR_VIEWS } from '../utils/calendarUrl.js'

export default function CalendarPanel() {
  const [savedView, setView] = useLocalStorage('kitchen-dashboard:calendar-view', 'AGENDA')
  // Ignore anything unexpected saved under the key.
  const view = CALENDAR_VIEWS.includes(savedView) ? savedView : 'AGENDA'
  // Re-check every minute so "today" moves at midnight.
  const now = useNow(60_000)
  // Drawn by the app only when events exist; otherwise the Google embed.
  const events = FEATURES.nativeCalendar ? EXTRAS.calendarEvents?.(now) : null

  return (
    <Panel
      title="Calendar"
      className="calendar-card"
      actions={<CalendarViewToggle views={CALENDAR_VIEWS} value={view} onChange={setView} />}
    >
      {events ? (
        <NativeCalendar view={view} events={events} owners={EXTRAS.calendarOwners} now={now} />
      ) : (
        <CalendarEmbed view={view} />
      )}
    </Panel>
  )
}
