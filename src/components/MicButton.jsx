export default function MicButton({ listening, disabled, onClick }) {
  return (
    <button
      type="button"
      className={listening ? 'mic-button listening' : 'mic-button'}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={listening}
      aria-label={listening ? 'Stop listening' : 'Add items by voice'}
      title={listening ? 'Stop listening' : 'Add items by voice'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
      </svg>
    </button>
  )
}
