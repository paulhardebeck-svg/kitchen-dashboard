const LABELS = { AGENDA: 'Agenda', WEEK: 'Week' }

// Two big buttons; the pressed one is filled in.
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
          {LABELS[view] ?? view}
        </button>
      ))}
    </div>
  )
}
