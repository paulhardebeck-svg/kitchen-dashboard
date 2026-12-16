import { PEOPLE, person, personStyle } from '../config/people.js'
import Avatar from './Avatar.jsx'
import StarIcon from './StarIcon.jsx'

// One tile per person: stars this week and progress toward their goal.
// `stars` is { [personKey]: { stars, goal } }; people without an entry are skipped.
export default function ChoreStarTiles({ stars }) {
  const keys = Object.keys(stars).filter((key) => PEOPLE[key])
  return (
    <ul className="star-tiles">
      {keys.map((key) => {
        const { stars: count, goal } = stars[key]
        const percent = goal ? Math.min(100, Math.round((count / goal) * 100)) : 0
        return (
          <li key={key} className="star-tile person" style={personStyle(key)}>
            <span className="star-tile-head">
              <Avatar who={key} size="sm" />
              <span className="star-tile-name">{person(key).name}</span>
            </span>
            <span className="star-count">
              <StarIcon />
              {count} this week
            </span>
            <span
              className="progress"
              role="progressbar"
              aria-label={`${person(key).name}'s stars`}
              aria-valuenow={count}
              aria-valuemin={0}
              aria-valuemax={goal}
            >
              <span style={{ width: `${percent}%` }} />
            </span>
          </li>
        )
      })}
    </ul>
  )
}
