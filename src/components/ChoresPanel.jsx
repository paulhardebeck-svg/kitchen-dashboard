import Panel from './Panel.jsx'

const PLACEHOLDER_CHORES = [
  'Feed Nellie',
  'Water the garden',
  'Take out recycling',
  'Tidy Peyton’s room',
]

export default function ChoresPanel() {
  return (
    <Panel title="Chores">
      <ul className="list">
        {PLACEHOLDER_CHORES.map((chore) => (
          <li key={chore}>{chore}</li>
        ))}
      </ul>
    </Panel>
  )
}
