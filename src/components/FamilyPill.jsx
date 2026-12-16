import { HOUSEHOLD_NAME, PEOPLE_ORDER } from '../config/people.js'
import Avatar from './Avatar.jsx'

// Everyone's avatar, the cat's paw, and the household's name.
export default function FamilyPill() {
  return (
    <div className="family-pill">
      <div className="family-avatars">
        {PEOPLE_ORDER.map((key) => (
          <Avatar key={key} who={key} size="lg" />
        ))}
        <span className="avatar avatar-lg pet-avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="5.5" cy="10" r="1.8" />
            <circle cx="9.5" cy="5.5" r="1.8" />
            <circle cx="14.5" cy="5.5" r="1.8" />
            <circle cx="18.5" cy="10" r="1.8" />
            <path d="M12 11c-3 0-5.5 4-5.5 6.5 0 1.7 1.4 2.5 3 2.2 1-.2 1.7-.6 2.5-.6s1.5.4 2.5.6c1.6.3 3-.5 3-2.2C17.5 15 15 11 12 11z" />
          </svg>
        </span>
      </div>
      <span className="household-name">{HOUSEHOLD_NAME}</span>
    </div>
  )
}
