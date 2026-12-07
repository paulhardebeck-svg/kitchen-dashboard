import useWeather from '../hooks/useWeather.js'
import { describeWeather } from '../utils/weatherCodes.js'
import WeatherIcon from './WeatherIcon.jsx'

export default function Weather() {
  const weather = useWeather()

  // Nothing until the first reading arrives (or if it never does).
  if (!weather) return null

  const { kind, label } = describeWeather(weather.code)
  const rounded = Math.round(weather.temperature)
  // A real minus sign (−) lines up with the digits; a hyphen leaves a gap.
  // Comparing with < 0 also keeps -0.3 from showing as "-0".
  const temperature = rounded < 0 ? `−${Math.abs(rounded)}` : `${Math.abs(rounded)}`
  const description = `${temperature}°F, ${label}`

  return (
    <p className="weather" title={description} aria-label={description}>
      <WeatherIcon kind={kind} isDay={weather.isDay} />
      <span className="weather-temp" aria-hidden="true">
        {temperature}°
      </span>
    </p>
  )
}
