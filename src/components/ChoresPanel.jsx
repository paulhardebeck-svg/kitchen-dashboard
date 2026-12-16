import Panel from './Panel.jsx'
import ChoreList from './ChoreList.jsx'
import ChoreStarTiles from './ChoreStarTiles.jsx'
import RewardBanner from './RewardBanner.jsx'
import OverflowMenu from './OverflowMenu.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { FEATURES } from '../config/features.js'
import { EXTRAS } from '../data/extras.js'
import sampleChores from '../data/chores.sample.json'

export default function ChoresPanel() {
  // { [choreId]: true } for each chore that is done, saved across refreshes.
  const [checked, setChecked] = useLocalStorage('kitchen-dashboard:chores-checked', {})

  function toggle(id) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const doneCount = sampleChores.filter((c) => checked[c.id]).length
  // Stars only show once something tracks them (dev sample data for now).
  const stars = FEATURES.choreStars ? EXTRAS.choreStars : null
  const reward = FEATURES.choreStars ? EXTRAS.reward : null

  return (
    <Panel
      title="Chores"
      className="chores-card"
      meta={`${doneCount} of ${sampleChores.length} done`}
      actions={
        <OverflowMenu
          label="More chore options"
          items={[{ label: 'Reset week', onSelect: () => setChecked({}) }]}
        />
      }
    >
      {stars && <ChoreStarTiles stars={stars} />}
      <ChoreList chores={sampleChores} checked={checked} onToggle={toggle} showStars={Boolean(stars)} />
      {reward && <RewardBanner reward={reward} />}
    </Panel>
  )
}
