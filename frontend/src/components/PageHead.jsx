export default function PageHead({ crumb, title, children }) {
  return (
    <>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small mb-2">
          {['홈', ...crumb].map((c, i, a) => (
            <li key={c} className={`breadcrumb-item ${i === a.length - 1 ? 'active' : ''}`}>{c}</li>
          ))}
        </ol>
      </nav>
      <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
        <h4 className="mb-0">{title}</h4>
        {children}
      </div>
    </>
  )
}
