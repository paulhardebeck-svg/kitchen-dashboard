import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export default function GroceryList() {
  // [{ id, name, checked }], saved across refreshes.
  const [items, setItems] = useLocalStorage('kitchen-dashboard:groceries', [])
  // What's typed in the box. Not saved: it's only a draft.
  const [draft, setDraft] = useState('')

  // A form submit fires for both the Add button and the Enter key.
  function addItem(event) {
    event.preventDefault()
    const name = draft.trim()
    if (!name) return
    setItems((prev) => [...prev, { id: newId(), name, checked: false }])
    setDraft('')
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
        <input
          type="text"
          className="grocery-input"
          placeholder="Add an item"
          aria-label="New grocery item"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="add-button">
          Add
        </button>
      </form>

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
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="grocery-footer">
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
