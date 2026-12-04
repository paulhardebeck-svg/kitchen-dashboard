import { useEffect, useState } from 'react'

export default function Header() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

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
      <time className="header-clock" dateTime={now.toISOString()}>
        {time}
      </time>
    </header>
  )
}
