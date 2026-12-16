import { useEffect, useState } from 'react'
import useSpeechRecognition from '../hooks/useSpeechRecognition.js'
import MicButton from './MicButton.jsx'
import VoiceStatus from './VoiceStatus.jsx'
import KrogerButton from './KrogerButton.jsx'
import { FEATURES } from '../config/features.js'
import { EXTRAS } from '../data/extras.js'
import {
  applyPlan,
  describePlan,
  planAdditions,
  splitSpokenItems,
} from '../utils/groceryItems.js'

// How long to show what voice input heard before adding it.
const REVIEW_MS = 2500
// How long a result message ("Added Eggs and Bread.") stays up.
const NOTICE_MS = 4000

// `items` / `setItems` live in GroceriesPanel so the header can count them.
export default function GroceryList({ items, setItems }) {
  // What's typed in the box. Not saved: it's only a draft.
  const [draft, setDraft] = useState('')
  // Voice result waiting to be added: { heard, plan }.
  const [review, setReview] = useState(null)
  // Short message after adding, e.g. "Milk is already on the list."
  const [notice, setNotice] = useState(null)

  const speech = useSpeechRecognition({
    // One segment per pause; each may still hold "milk and eggs".
    onResult: (segments) => {
      setNotice(null)
      setReview({
        heard: segments.join(', '),
        plan: planAdditions(segments.flatMap(splitSpokenItems), items),
      })
    },
  })

  // After a short pause to spot mistakes, add what was heard.
  useEffect(() => {
    if (!review) return
    const id = setTimeout(() => {
      setItems((prev) => applyPlan(prev, review.plan))
      setNotice(describePlan(review.plan))
      setReview(null)
    }, REVIEW_MS)
    return () => clearTimeout(id)
  }, [review, setItems])

  useEffect(() => {
    if (!notice) return
    const id = setTimeout(() => setNotice(null), NOTICE_MS)
    return () => clearTimeout(id)
  }, [notice])

  // A form submit fires for both the Add button and the Enter key.
  function addItem(event) {
    event.preventDefault()
    const name = draft.trim()
    if (!name) return
    const plan = planAdditions([name], items)
    setItems((prev) => applyPlan(prev, plan))
    setNotice(plan.skip.length ? describePlan(plan) : null)
    setDraft('')
  }

  function toggleListening() {
    if (speech.listening) {
      speech.stop()
    } else {
      setNotice(null)
      speech.start()
    }
  }

  function toggle(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    )
  }

  function clearChecked() {
    setItems((prev) => prev.filter((item) => !item.checked))
  }

  const checkedCount = items.filter((item) => item.checked).length

  return (
    <div className="grocery-list">
      <form className="grocery-form" onSubmit={addItem}>
        <label className="visually-hidden" htmlFor="grocery-input">
          New grocery item
        </label>
        <input
          id="grocery-input"
          type="text"
          className="field grocery-input"
          placeholder="Add item"
          autoComplete="off"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="icon-button add-button" aria-label="Add item" title="Add item">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        {/* Hidden entirely where the browser can't do speech (Firefox). */}
        {speech.supported && (
          <MicButton
            listening={speech.listening}
            disabled={Boolean(review)}
            onClick={toggleListening}
          />
        )}
      </form>

      <VoiceStatus
        listening={speech.listening}
        interim={speech.interim}
        review={review}
        error={speech.error}
        notice={notice}
        onCancel={() => setReview(null)}
      />

      {items.length === 0 ? (
        <p className="placeholder">The list is empty.</p>
      ) : (
        <ul className="grocery-items">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.checked ? 'grocery-item done' : 'grocery-item'}
                aria-pressed={item.checked}
                onClick={() => toggle(item.id)}
              >
                <span className="grocery-ring" aria-hidden="true" />
                <span className="grocery-name">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="grocery-footer">
        {FEATURES.krogerButton && EXTRAS.krogerPreview && <KrogerButton />}
        <button
          type="button"
          className="secondary-button"
          onClick={clearChecked}
          disabled={checkedCount === 0}
        >
          Clear checked
        </button>
      </div>
    </div>
  )
}
