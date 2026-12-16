import useWeather from '../hooks/useWeather.js'
import { describeWeather } from '../utils/weatherCodes.js'
import WeatherIcon from './WeatherIcon.jsx'

// A real minus sign (−) lines up with the digits; a hyphen leaves a gap.
// Comparing with < 0 also keeps -0.3 from showing as "-0".
function degrees(value) {
  const rounded = Math.round(value)
  return rounded < 0 ? `−${Math.abs(rounded)}` : `${Math.abs(rounded)}`
}

export default function Weather() {
  const weather = useWeather()

  // Nothing until the first reading arrives (or if it never does).
  if (!weather) return null

  const { kind, label } = describeWeather(weather.code)
  const temperature = degrees(weather.temperature)
  const hasRange = typeof weather.high === 'number' && typeof weather.low === 'number'
  const range = hasRange ? `High ${degrees(weather.high)}° Low ${degrees(weather.low)}°` : ''
  const description = [`${temperature}°F`, label, range].filter(Boolean).join(', ')

  return (
    <div className="weather" role="img" title={description} aria-label={description}>
      <WeatherIcon kind={kind} isDay={weather.isDay} />
      <div className="weather-text" aria-hidden="true">
        <span className="weather-temp">{temperature}°</span>
        <span className="weather-detail">
          {label}
          {hasRange && ` · ${range}`}
        </span>
      </div>
    </div>
  )
}
