import Panel from './Panel.jsx'
import ChoreList from './ChoreList.jsx'
import sampleChores from '../data/chores.sample.json'

export default function ChoresPanel() {
  return (
    <Panel title="Chores">
      <ChoreList chores={sampleChores} />
    </Panel>
  )
}
