// `actions` (optional) sits at the right of the title, e.g. a toggle.
export default function Panel({ title, actions, children }) {
  return (
    <section className="panel" aria-label={title}>
      {actions ? (
        <div className="panel-header">
          <h2 className="panel-title">{title}</h2>
          {actions}
        </div>
      ) : (
        <h2 className="panel-title">{title}</h2>
      )}
      <div className="panel-body">{children}</div>
    </section>
  )
}
