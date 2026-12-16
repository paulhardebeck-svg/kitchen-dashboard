export default function MicButton({ listening, disabled, onClick }) {
  return (
    <button
      type="button"
      className={listening ? 'icon-button mic-button listening' : 'icon-button mic-button'}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={listening}
      aria-label={listening ? 'Stop listening' : 'Add items by voice'}
      title={listening ? 'Stop listening' : 'Add items by voice'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </svg>
    </button>
  )
}
