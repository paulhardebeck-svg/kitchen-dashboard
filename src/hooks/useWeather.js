import { useEffect, useState } from 'react'

// Denver, used when VITE_WEATHER_LAT / VITE_WEATHER_LON aren't set.
const DEFAULT_LAT = 39.74
const DEFAULT_LON = -104.99

const REFRESH_MS = 15 * 60 * 1000 // every 15 minutes
const TIMEOUT_MS = 10 * 1000 // give up on a slow request after 10 seconds

function readCoordinate(value, fallback, limit) {
  const number = Number.parseFloat(value)
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : fallback
}

const LAT = readCoordinate(import.meta.env.VITE_WEATHER_LAT, DEFAULT_LAT, 90)
const LON = readCoordinate(import.meta.env.VITE_WEATHER_LON, DEFAULT_LON, 180)

/*
 * Current weather from Open-Meteo (free, no API key).
 *
 *   const weather = useWeather()
 *   // null until the first reading arrives, then
 *   // { temperature: 41.3, code: 3, isDay: true, high: 48.2, low: 30.1,
 *   //   updatedAt: 1765... }
 *   // high/low are today's forecast, or null if the response lacks them.
 *
 * Fetches on mount and every 15 minutes. If a fetch fails (offline, slow,
 * bad response), the last good reading stays; nothing is shown until the
 * first one succeeds.
 */
export default function useWeather(lat = LAT, lon = LON) {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    const url =
      'https://api.open-meteo.com/v1/forecast' +
      `?latitude=${lat}&longitude=${lon}` +
      '&current=temperature_2m,weather_code,is_day' +
      '&daily=temperature_2m_max,temperature_2m_min&forecast_days=1' +
      '&temperature_unit=fahrenheit&timezone=auto'

    let stopped = false
    let controller

    async function load() {
      controller?.abort()
      controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS)
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        const current = data?.current
        const temperature = current?.temperature_2m
        const code = current?.weather_code
        if (typeof temperature !== 'number' || typeof code !== 'number') {
          throw new Error('Unexpected response')
        }
        const high = data?.daily?.temperature_2m_max?.[0]
        const low = data?.daily?.temperature_2m_min?.[0]
        if (!stopped) {
          setWeather({
            temperature,
            code,
            isDay: current.is_day !== 0,
            high: typeof high === 'number' ? high : null,
            low: typeof low === 'number' ? low : null,
            updatedAt: Date.now(),
          })
        }
      } catch (error) {
        // Keep the last reading. Aborts are ours (timeout or unmount).
        if (!stopped && error.name !== 'AbortError') {
          console.warn(`Weather update failed (${error.message}); keeping the last reading.`)
        }
      } finally {
        clearTimeout(timeout)
      }
    }

    load()
    const interval = setInterval(load, REFRESH_MS)
    return () => {
      stopped = true
      clearInterval(interval)
      controller?.abort()
    }
  }, [lat, lon])

  return weather
}
