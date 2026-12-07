// Google's embed picks its view from the `mode` query parameter:
// AGENDA (a list of upcoming events), WEEK or MONTH. There is no DAY mode
// for embeds, so Agenda is our "today" view.
export const CALENDAR_VIEWS = ['AGENDA', 'WEEK']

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
