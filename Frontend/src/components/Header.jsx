const STATUS_TEXT = {
  checking: 'Checking API',
  connected: 'API online',
  disconnected: 'API offline',
}

export default function Header({ apiStatus }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="logo">
          <span className="logo__mark" aria-hidden="true" />
          <span className="logo__text">CreditRisk</span>
        </div>

        <div className={`api-pill api-pill--${apiStatus}`} role="status">
          <span className="api-pill__dot" />
          {STATUS_TEXT[apiStatus]}
        </div>
      </div>
    </header>
  )
}
