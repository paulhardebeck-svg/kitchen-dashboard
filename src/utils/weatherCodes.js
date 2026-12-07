// Open-Meteo reports conditions as WMO weather codes.
// Group them into the few icons the dashboard draws.
// https://open-meteo.com/en/docs (see "WMO Weather interpretation codes")
const GROUPS = [
  { kind: 'clear', label: 'Clear', codes: [0] },
  { kind: 'partly', label: 'Partly cloudy', codes: [1, 2] },
  { kind: 'cloudy', label: 'Cloudy', codes: [3] },
  { kind: 'fog', label: 'Fog', codes: [45, 48] },
  // Drizzle, freezing drizzle, rain, freezing rain, rain showers.
  { kind: 'rain', label: 'Rain', codes: [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82] },
  // Snow, snow grains, snow showers.
  { kind: 'snow', label: 'Snow', codes: [71, 73, 75, 77, 85, 86] },
  // Thunderstorm, with or without hail.
  { kind: 'storm', label: 'Thunderstorm', codes: [95, 96, 99] },
]

const BY_CODE = new Map(GROUPS.flatMap((g) => g.codes.map((code) => [code, g])))

// 63 -> { kind: 'rain', label: 'Rain' }. Unknown codes show as cloudy.
export function describeWeather(code) {
  const group = BY_CODE.get(code) ?? GROUPS[2]
  return { kind: group.kind, label: group.label }
}
