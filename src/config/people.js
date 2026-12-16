// The family, in one place. Every avatar, tint, dot and checkbox color comes
// from here, so a person looks the same in every panel.
//   key -> { name, initials, color, tint }
// `color` is the strong color (avatars, dots, checkboxes); `tint` is the pale
// background for that person's rows and tiles. Night mode dims both in CSS.
export const PEOPLE = {
  paul: { name: 'Paul', initials: 'P', color: '#2563C9', tint: '#EDF2FB' },
  kate: { name: 'Kate', initials: 'K', color: '#C2571A', tint: '#FBF1EA' },
  peyton: { name: 'Peyton', initials: 'Pe', color: '#7C4DC4', tint: '#F3EEFA' },
}

// Order used wherever everyone is listed (header pill, chore tiles).
export const PEOPLE_ORDER = ['paul', 'kate', 'peyton']

// Neutral gray for anything that doesn't belong to one person.
export const NOBODY = { name: '', initials: '', color: '#8A8F8B', tint: '#F1EEE8' }

const BY_NAME = new Map(Object.entries(PEOPLE).map(([key, p]) => [p.name.toLowerCase(), key]))

// "Paul" or "paul" -> "paul"; anything else -> null.
export function personKey(name) {
  return BY_NAME.get(String(name ?? '').trim().toLowerCase()) ?? null
}

export function person(key) {
  return PEOPLE[key] ?? NOBODY
}

// CSS custom properties for a person, for a `style` prop. The CSS reads
// --person / --person-tint through the .person class, which is where night
// mode dims them.
export function personStyle(key) {
  const p = person(key)
  return { '--person': p.color, '--person-tint': p.tint }
}

// Shown in the header pill next to the family's avatars.
export const HOUSEHOLD_NAME = 'Hardebeck house'
