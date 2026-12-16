import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import useNow from '../hooks/useNow.js'
import samplePlan from '../data/meals.sample.json'

// getDay() order: 0 is Sunday.
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

export default function DinnerStrip() {
  // Re-check the day every minute so the meal changes at midnight.
  const day = DAYS[useNow(60_000).getDay()]
  // Edits by day, e.g. { tuesday: "Leftovers" }. They repeat every week,
  // like the plan itself. An empty string means "nothing planned".
  const [edits, setEdits] = useLocalStorage('kitchen-dashboard:meals', {})
  // The text being edited, or null when not editing.
  const [draft, setDraft] = useState(null)

  const meal = (day in edits ? edits[day] : samplePlan[day] ?? '').trim()

  function save(event) {
    event.preventDefault()
    setEdits((prev) => ({ ...prev, [day]: draft.trim() }))
    setDraft(null)
  }

  if (draft !== null) {
    return (
      <section className="dinner-strip editing" aria-label="Tonight's dinner">
        <form className="dinner-form" onSubmit={save}>
          <label className="dinner-label" htmlFor="dinner-input">
            Tonight's dinner
          </label>
          <input
            id="dinner-input"
            className="grocery-input dinner-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setDraft(null)}
            placeholder="What's for dinner?"
            autoComplete="off"
            autoFocus
          />
          <div className="dinner-actions">
            <button type="button" className="secondary-button" onClick={() => setDraft(null)}>
              Cancel
            </button>
            <button type="submit" className="add-button">
              Save
            </button>
          </div>
        </form>
      </section>
    )
  }

  return (
    <section className="dinner-strip" aria-label="Tonight's dinner">
      <button
        type="button"
        className="dinner-show"
        onClick={() => setDraft(meal)}
        aria-label={`Tonight's dinner: ${meal || 'Nothing planned'}. Tap to edit.`}
      >
        <span className="dinner-label">Tonight's dinner</span>
        <span className={meal ? 'dinner-meal' : 'dinner-meal empty'}>
          {meal || 'Nothing planned'}
        </span>
      </button>
    </section>
  )
}
