/*
 * Feature flags for parts of the new design whose data doesn't exist yet.
 *
 * Each panel shows one of these only when its flag is on AND it has data.
 * In production nothing provides that data yet, so they stay hidden.
 *
 * Sample data: in `npm run dev` only, open the app with `?sample` in the URL
 * (http://localhost:5173/kitchen-dashboard/?sample) to fill every slot with
 * the clearly fake data in src/data/sample.dev.js. Production builds never
 * include it: `import.meta.env.DEV` is false there, so the code is dropped.
 */
export const FEATURES = {
  // Calendar drawn by the app (week strip + event rows) instead of the
  // Google embed. Needs events from the Calendar API (not built yet).
  nativeCalendar: true,
  // Weekly star counts per person, "+1 ★" on chores, and the reward banner.
  choreStars: true,
  // "Paul's cooking · 6:30" line on the dinner card.
  dinnerDetails: true,
  // Next 4 days of meals on the dinner card. Uses the existing weekly meal
  // plan (meals.sample.json + edits), so this one has real data today.
  mealPlanDays: true,
  // "Send list to Kroger cart" button. Not wired up: it does nothing yet.
  krogerButton: true,
  // Countdown, reminder and family-note chips in the footer row.
  footerChips: true,
}

export const SAMPLE_MODE =
  import.meta.env.DEV &&
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).has('sample')
