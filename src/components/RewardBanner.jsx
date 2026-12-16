import { person } from '../config/people.js'

// "Peyton's reward: movie night pick — 8 of 10 stars · 2 to go"
export default function RewardBanner({ reward }) {
  const left = Math.max(0, reward.goal - reward.stars)
  return (
    <div className="reward">
      <svg className="reward-icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="8" width="18" height="13" rx="2" />
        <path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z" />
      </svg>
      <div className="reward-text">
        <span className="reward-title">
          {person(reward.who).name}'s reward: {reward.title}
        </span>
        <span className="reward-sub">
          {reward.stars} of {reward.goal} stars · {left ? `${left} to go` : 'earned!'}
        </span>
      </div>
    </div>
  )
}
