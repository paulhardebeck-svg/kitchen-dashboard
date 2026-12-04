// The line under the grocery form that shows what voice input is doing.
export default function VoiceStatus({ listening, interim, review, error, notice, onCancel }) {
  let content = null

  if (listening) {
    content = (
      <p className="voice-status listening">
        <span className="listening-dot" aria-hidden="true" />
        <strong>Listening…</strong>
        {interim && <span className="voice-heard"> “{interim}”</span>}
      </p>
    )
  } else if (review) {
    const { add, restore, skip } = review.plan
    const adding = [...add, ...restore]
    content = (
      <div className="voice-status review">
        <p>
          Heard <span className="voice-heard">“{review.heard}”</span>
        </p>
        <p>
          {adding.length ? (
            <>
              Adding <strong>{adding.join(', ')}</strong>
            </>
          ) : (
            'Nothing new to add'
          )}
          {skip.length > 0 && <span className="voice-skip"> · already listed: {skip.join(', ')}</span>}
        </p>
        <button type="button" className="secondary-button voice-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    )
  } else if (error) {
    content = <p className="voice-status error">{error}</p>
  } else if (notice) {
    content = <p className="voice-status">{notice}</p>
  }

  return (
    <div className="voice-status-area" aria-live="polite">
      {content}
    </div>
  )
}
