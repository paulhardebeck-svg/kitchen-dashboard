import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import useNow from '../hooks/useNow.js'
import { FEATURES } from '../config/features.js'
import { person } from '../config/people.js'
import { EXTRAS } from '../data/extras.js'
import { addDays, weekdayShort } from '../utils/dates.js'
import weeklyPlan from '../data/meals.sample.json'

// getDay() order: 0 is Sunday.
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

export default function DinnerCard() {
  // Re-check the day every minute so the meal changes at midnight.
  const now = useNow(60_000)
  const day = DAYS[now.getDay()]
  // Edits by day, e.g. { tuesday: "Leftovers" }. They repeat every week,
  // like the plan itself. An empty string means "nothing planned".
  const [edits, setEdits] = useLocalStorage('kitchen-dashboard:meals', {})
  // The text being edited, or null when not editing.
  const [draft, setDraft] = useState(null)

  const plan = EXTRAS.mealPlan ?? weeklyPlan
  const mealFor = (key) => (key in edits ? edits[key] : plan[key] ?? '').trim()
  const meal = mealFor(day)

  // The next 4 days, shown only if at least one has something planned.
  const upcoming = Array.from({ length: 4 }, (_, i) => {
    const date = addDays(now, i + 1)
    return { key: DAYS[date.getDay()], label: weekdayShort(date), meal: mealFor(DAYS[date.getDay()]) }
  })
  const showUpcoming = FEATURES.mealPlanDays && upcoming.some((d) => d.meal)

  const details = FEATURES.dinnerDetails ? EXTRAS.dinnerDetails : null

  function save(event) {
    event.preventDefault()
    setEdits((prev) => ({ ...prev, [day]: draft.trim() }))
    setDraft(null)
  }

  return (
    <section className="dinner-card" aria-label="Tonight's dinner">
      <div className="dinner-top">
        <span className="dinner-label">Tonight's dinner</span>
        {details && (
          <span className="dinner-details">
            {person(details.cook).name}'s cooking · {details.time}
          </span>
        )}
      </div>

      {draft !== null ? (
        <form className="dinner-form" onSubmit={save}>
          <label className="visually-hidden" htmlFor="dinner-input">
            Tonight's dinner
          </label>
          <input
            id="dinner-input"
            className="field dinner-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setDraft(null)}
            placeholder="What's for dinner?"
            autoComplete="off"
            autoFocus
          />
          <button type="button" className="dinner-button" onClick={() => setDraft(null)}>
            Cancel
          </button>
          <button type="submit" className="dinner-button primary">
            Save
          </button>
        </form>
      ) : (
        <button
          type="button"
          className={meal ? 'dinner-meal' : 'dinner-meal empty'}
          onClick={() => setDraft(meal)}
          aria-label={`Tonight's dinner: ${meal || 'Nothing planned'}. Tap to edit.`}
        >
          {meal || 'Nothing planned'}
        </button>
      )}

      {showUpcoming && (
        <ul className="meal-days" aria-label="Coming up">
          {upcoming.map((d) => (
            <li key={d.key} className="meal-day">
              <span className="meal-day-name">{d.label}</span>
              <span className={d.meal ? 'meal-day-meal' : 'meal-day-meal empty'}>
                {d.meal || '—'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
