import Panel from './Panel.jsx'

const PLACEHOLDER_GROCERIES = ['Milk', 'Eggs', 'Bread', 'Cat food']

export default function GroceriesPanel() {
  return (
    <Panel title="Groceries">
      <ul className="list">
        {PLACEHOLDER_GROCERIES.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Panel>
  )
}
