import useNow from '../hooks/useNow.js'
import Clock from './Clock.jsx'
import FamilyPill from './FamilyPill.jsx'
import Weather from './Weather.jsx'

export default function Header() {
  const now = useNow(1000)
  const weekday = now.toLocaleDateString(undefined, { weekday: 'long' })
  const day = now.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })

  return (
    <header className="header">
      <div className="header-date">
        <p className="header-weekday">{weekday}</p>
        <h1 className="header-day">{day}</h1>
      </div>
      <FamilyPill />
      <div className="header-right">
        <Weather />
        <Clock now={now} />
      </div>
    </header>
  )
}
