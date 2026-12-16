import { personKey, personStyle } from '../config/people.js'

// One row per chore. The whole row is the tap target; the checkbox is drawn
// in the owner's color.
export default function ChoreList({ chores, checked, onToggle, showStars }) {
  return (
    <ul className="chores">
      {chores.map((chore) => {
        const done = Boolean(checked[chore.id])
        return (
          <li key={chore.id}>
            <label
              className={done ? 'chore person done' : 'chore person'}
              style={personStyle(personKey(chore.owner))}
            >
              <input
                type="checkbox"
                className="chore-check"
                checked={done}
                onChange={() => onToggle(chore.id)}
              />
              <span className="chore-text">
                <span className="chore-title">{chore.title}</span>
                <span className="chore-owner">
                  {[chore.owner, chore.when].filter(Boolean).join(' · ')}
                </span>
              </span>
              {showStars && (
                <span className="chore-star" aria-label="worth 1 star">
                  +1 ★
                </span>
              )}
            </label>
          </li>
        )
      })}
    </ul>
  )
}
