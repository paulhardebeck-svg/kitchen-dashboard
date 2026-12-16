// A white card with a big heading. `meta` (small text) and `actions`
// (controls) sit at the right of the heading.
export default function Panel({ title, meta, actions, className = '', children }) {
  return (
    <section className={`card ${className}`} aria-label={title}>
      <div className="card-header">
        <h2 className="card-title">{title}</h2>
        {(meta || actions) && (
          <div className="card-header-end">
            {meta && <span className="card-meta">{meta}</span>}
            {actions}
          </div>
        )}
      </div>
      {children}
    </section>
  )
}
