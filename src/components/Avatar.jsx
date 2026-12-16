import { person, personStyle } from '../config/people.js'

// A person's initials in a circle of their color. size: 'sm' | 'md' | 'lg'.
// Decorative by default; pass `labelled` when the avatar is the only place
// the person's name appears.
export default function Avatar({ who, size = 'md', labelled = false }) {
  const p = person(who)
  const classes = ['avatar', `avatar-${size}`, 'person']
  if (p.initials.length > 1) classes.push('avatar-wide')
  return (
    <span
      className={classes.join(' ')}
      style={personStyle(who)}
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? p.name || 'Everyone' : undefined}
      aria-hidden={labelled ? undefined : true}
      title={p.name || undefined}
    >
      {p.initials}
    </span>
  )
}
