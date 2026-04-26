export function PageHeader({ title, subtitle }) {
  return (
    <header className="pageHeader">
      <div className="pageHeader__badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="pageHeader__badgeIcon">
          <path
            fill="currentColor"
            d="M7 18c-1.1 0-2-.9-2-2V6H3V4h3a1 1 0 0 1 1 1v1h14l-1.2 6.2A2 2 0 0 1 16.8 14H8l.1.5c.1.3.4.5.7.5h8v2H7Zm1.2-6h8.6c.4 0 .7-.3.8-.7L18.2 8H7v6h1.2ZM7 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
          />
        </svg>
      </div>
      <div className="pageHeader__text">
        <h1 className="pageHeader__title">{title}</h1>
        <p className="pageHeader__subtitle">{subtitle}</p>
      </div>
    </header>
  )
}

