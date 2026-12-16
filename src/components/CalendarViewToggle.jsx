import { CALENDAR_VIEW_LABELS } from '../utils/calendarUrl.js'

// Segmented control: Day / Week / Month. The pressed one is filled in.
export default function CalendarViewToggle({ views, value, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="Calendar view">
      {views.map((view) => (
        <button
          key={view}
          type="button"
          className="view-toggle-button"
          aria-pressed={view === value}
          onClick={() => onChange(view)}
        >
          {CALENDAR_VIEW_LABELS[view] ?? view}
        </button>
      ))}
    </div>
  )
}
