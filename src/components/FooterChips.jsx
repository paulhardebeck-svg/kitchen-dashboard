import { personStyle } from '../config/people.js'

// Pill chips under the panels: a countdown, a reminder, a family note.
// chips: [{ id, kind: 'countdown' | 'reminder' | 'note', who, text, count? }]
export default function FooterChips({ chips }) {
  return (
    <ul className="footer-chips" aria-label="Reminders">
      {chips.map((chip) => (
        <li key={chip.id} className={`chip chip-${chip.kind} person`} style={personStyle(chip.who)}>
          {chip.kind === 'countdown' && <span className="chip-count">{chip.count}</span>}
          {chip.kind === 'reminder' && (
            <svg className="chip-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3" />
            </svg>
          )}
          {chip.kind === 'note' && (
            <svg className="chip-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
            </svg>
          )}
          <span className="chip-text">{chip.text}</span>
        </li>
      ))}
    </ul>
  )
}
