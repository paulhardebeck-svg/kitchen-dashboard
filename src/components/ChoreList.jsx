import useLocalStorage from '../hooks/useLocalStorage.js'

export default function ChoreList({ chores }) {
  // { [choreId]: true } for each chore that is done, saved across refreshes.
  const [checked, setChecked] = useLocalStorage(
    'kitchen-dashboard:chores-checked',
    {},
  )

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
