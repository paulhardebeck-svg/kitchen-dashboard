// Simple drawn weather icons. Colors come from CSS variables so they dim
// in night mode. `kind` is one of the groups in utils/weatherCodes.js.

const CLOUD = 'M15 37h20a8 8 0 0 0 .9-15.95A11 11 0 0 0 14.6 23.1 7 7 0 0 0 15 37z'

function Sun({ cx = 24, cy = 24, r = 8 }) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4
    const x1 = cx + Math.cos(a) * (r + 4)
    const y1 = cy + Math.sin(a) * (r + 4)
    const x2 = cx + Math.cos(a) * (r + 8)
    const y2 = cy + Math.sin(a) * (r + 8)
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
  })
  return (
    <g className="wx-sun">
      <circle cx={cx} cy={cy} r={r} />
      {rays}
    </g>
  )
}

function Moon({ dx = 0, dy = 0, scale = 1 }) {
  return (
    <path
      className="wx-moon"
      transform={`translate(${dx} ${dy}) scale(${scale})`}
      d="M30 8a14 14 0 1 0 10 24A12 12 0 0 1 30 8z"
    />
  )
}

function Cloud({ dy = 0 }) {
  return <path className="wx-cloud" transform={`translate(0 ${dy})`} d={CLOUD} />
}

export default function WeatherIcon({ kind, isDay = true }) {
  let art
  switch (kind) {
    case 'clear':
      art = isDay ? <Sun /> : <Moon dx={-3} dy={1} />
      break
    case 'partly':
      art = (
        <>
          {isDay ? <Sun cx={17} cy={16} r={6} /> : <Moon dx={-7} dy={0} scale={0.7} />}
          <Cloud dy={4} />
        </>
      )
      break
    case 'rain':
      art = (
        <>
          <Cloud dy={-5} />
          <g className="wx-rain">
            <line x1="18" y1="37" x2="15" y2="44" />
            <line x1="25" y1="37" x2="22" y2="44" />
            <line x1="32" y1="37" x2="29" y2="44" />
          </g>
        </>
      )
      break
    case 'snow':
      art = (
        <>
          <Cloud dy={-5} />
          <g className="wx-snow">
            <circle cx="16" cy="39" r="3" />
            <circle cx="24.5" cy="43.5" r="3" />
            <circle cx="33" cy="39" r="3" />
          </g>
        </>
      )
      break
    case 'storm':
      art = (
        <>
          <Cloud dy={-5} />
          <path className="wx-bolt" d="M26 30l-6 9h5l-3 8 9-11h-5l3-6z" />
        </>
      )
      break
    case 'fog':
      art = (
        <g className="wx-fog">
          <line x1="8" y1="17" x2="40" y2="17" />
          <line x1="12" y1="25" x2="36" y2="25" />
          <line x1="8" y1="33" x2="40" y2="33" />
        </g>
      )
      break
    default:
      art = <Cloud />
  }

  return (
    <svg className="weather-icon" viewBox="0 0 48 48" aria-hidden="true">
      {art}
    </svg>
  )
}
