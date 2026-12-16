import Panel from './Panel.jsx'
import GroceryList from './GroceryList.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'

export default function GroceriesPanel() {
  // [{ id, name, checked }], saved across refreshes.
  const [items, setItems] = useLocalStorage('kitchen-dashboard:groceries', [])
  const count = items.length

  return (
    <Panel title="Groceries" className="groceries-card" meta={count === 1 ? '1 item' : `${count} items`}>
      <GroceryList items={items} setItems={setItems} />
    </Panel>
  )
}
