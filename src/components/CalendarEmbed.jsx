import { withCalendarMode } from '../utils/calendarUrl.js'

/*
 * The Google Calendar embed, used until the app reads events itself.
 *
 * 1. Family calendar — set VITE_CALENDAR_EMBED_URL in .env.local (git-ignored;
 *    copy .env.example). Use the "Embed code" src URL from Google Calendar
 *    settings. Vite reads it at build/dev start, so restart `npm run dev`
 *    after changing it.
 *
 * 2. Demo — if the variable is unset or empty, show the public US holidays
 *    calendar with a "Demo calendar" label, so the panel is never blank.
 *
 * The Day / Week / Month toggle sets the URL's `mode` parameter, so the embed
 * URL can be copied from Google as-is.
 *
 * Note: VITE_ variables are baked into the built JavaScript, so anyone who can
 * open the deployed site can read the URL. Only use a calendar you're happy
 * to have viewable by that audience.
 *
 * TODO(calendar-api): replace this embed with NativeCalendar. Plan:
 *   1. Read events with the Google Calendar API (events.list on each family
 *      calendar, timeMin/timeMax = the visible week or month). Needs an OAuth
 *      client or a small proxy; ask Paul before adding any credentials, and
 *      never ship a key in the public bundle.
 *   2. Map each calendar id to a person in eventPerson.js `calendarOwners`.
 *   3. Return the events from data/extras.js; the panel switches to
 *      NativeCalendar on its own once events exist.
 */
const DEMO_EMBED_URL =
  'https://calendar.google.com/calendar/embed?src=en.usa%23holiday%40group.v.calendar.google.com&mode=AGENDA&showPrint=0&showTabs=0&showCalendars=0'

const configuredUrl = import.meta.env.VITE_CALENDAR_EMBED_URL?.trim()

export default function CalendarEmbed({ view }) {
  const isDemo = !configuredUrl
  // A new src makes the iframe load the embed again in the new view.
  const src = withCalendarMode(configuredUrl || DEMO_EMBED_URL, view)

  return (
    <div className="calendar" data-view={view.toLowerCase()}>
      {isDemo && <span className="calendar-demo-label">Demo calendar</span>}
      {/* Wrapper lets CSS zoom the embed so its small text reads from afar. */}
      <div className="calendar-frame-wrap">
        <iframe
          className="calendar-frame"
          src={src}
          title={isDemo ? 'Demo calendar: US holidays' : 'Family calendar'}
        />
      </div>
    </div>
  )
}
