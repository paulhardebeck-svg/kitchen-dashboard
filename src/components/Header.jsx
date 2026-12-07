import useNow from '../hooks/useNow.js'
import Weather from './Weather.jsx'

export default function Header() {
  const now = useNow(1000)

  const date = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
  const time = now.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <header className="header">
      <h1 className="header-date">{date}</h1>
      <div className="header-right">
        <Weather />
        <time className="header-clock" dateTime={now.toISOString()}>
          {time}
        </time>
      </div>
    </header>
  )
}
