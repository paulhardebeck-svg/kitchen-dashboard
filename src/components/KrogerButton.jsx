// "Send list to Kroger cart". Placeholder for the Kroger integration:
// it is not wired up and does nothing when tapped.
export default function KrogerButton() {
  return (
    <button
      type="button"
      className="outline-button"
      aria-disabled="true"
      title="Not connected yet"
      onClick={(e) => e.preventDefault()}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
        <path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L21 8H6.3" />
      </svg>
      Send list to Kroger cart
    </button>
  )
}
