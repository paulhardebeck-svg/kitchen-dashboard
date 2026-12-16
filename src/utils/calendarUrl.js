// Google's embed picks its view from the `mode` query parameter:
// AGENDA (a list of upcoming events), WEEK or MONTH. There is no DAY mode
// for embeds, so Agenda is what the "Day" button shows there.
export const CALENDAR_VIEWS = ['AGENDA', 'WEEK', 'MONTH']

// Button labels. AGENDA keeps its name in storage so saved choices still work.
export const CALENDAR_VIEW_LABELS = { AGENDA: 'Day', WEEK: 'Week', MONTH: 'Month' }

// Returns `url` with its `mode` set to `view`, replacing any mode already in
// the URL. A URL that can't be parsed is returned unchanged.
export function withCalendarMode(url, view) {
  try {
    const parsed = new URL(url)
    parsed.searchParams.set('mode', view)
    return parsed.toString()
  } catch {
    return url
  }
}
