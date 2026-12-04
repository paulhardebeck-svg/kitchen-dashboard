import { useEffect, useState } from 'react'

const STORAGE_KEY = 'kitchen-dashboard:chores-checked'

// Read saved checks once, on first render. Bad or missing data starts empty.
function loadChecked() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved && typeof saved === 'object' ? saved : {}
  } catch {
    return {}
  }
}

export default function ChoreList({ chores }) {
  // { [choreId]: true } for each chore that is done.
  const [checked, setChecked] = useState(loadChecked)

  // Persist every change so a refresh keeps it.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
  }, [checked])

  function toggle(id) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function resetWeek() {
    setChecked({})
  }

  const doneCount = chores.filter((c) => checked[c.id]).length

  return (
    <div className="chore-list">
      <ul className="chores">
        {chores.map((chore) => (
          <li key={chore.id}>
            <label className={checked[chore.id] ? 'chore done' : 'chore'}>
              <input
                type="checkbox"
                className="chore-check"
                checked={Boolean(checked[chore.id])}
                onChange={() => toggle(chore.id)}
              />
              <span className="chore-title">{chore.title}</span>
              <span className="chore-owner">{chore.owner}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="chore-footer">
        <span className="chore-progress">
          {doneCount} of {chores.length} done
        </span>
        <button type="button" className="reset-button" onClick={resetWeek}>
          Reset week
        </button>
      </div>
    </div>
  )
}
