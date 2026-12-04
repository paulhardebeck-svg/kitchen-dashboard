import Panel from './Panel.jsx'

/*
 * Two modes:
 *
 * 1. Family calendar — set VITE_CALENDAR_EMBED_URL in .env.local (git-ignored;
 *    copy .env.example). Use the "Embed code" src URL from Google Calendar
 *    settings. Vite reads it at build/dev start, so restart `npm run dev`
 *    after changing it.
 *
 * 2. Demo — if the variable is unset or empty, show the public US holidays
 *    calendar with a "Demo calendar" label, so the panel is never blank.
 *
 * Note: VITE_ variables are baked into the built JavaScript, so anyone who can
 * open the deployed site can read the URL. Only use a calendar you're happy
 * to have viewable by that audience.
 */
const DEMO_EMBED_URL =
  'https://calendar.google.com/calendar/embed?src=en.usa%23holiday%40group.v.calendar.google.com&mode=AGENDA&showPrint=0&showTabs=0&showCalendars=0'

const configuredUrl = import.meta.env.VITE_CALENDAR_EMBED_URL?.trim()

export default function CalendarPanel() {
  const isDemo = !configuredUrl
  const src = configuredUrl || DEMO_EMBED_URL

  return (
    <Panel title="Calendar">
      <div className="calendar">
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
    </Panel>
  )
}
