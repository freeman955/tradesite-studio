import { NAV } from '../../data/constants'

export default function Navbar({ page, menuOpen, scrolled, onNavigate, onToggleMenu }) {
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <button type="button" className="nav-logo" onClick={() => onNavigate('Home')}>
          <div className="nav-logo-icon">🌐</div>
          TradeSite<span style={{ color: 'var(--accent)' }}>Studio</span>
        </button>

        <div className="nav-links">
          {NAV.map((n) => (
            <button
              key={n}
              type="button"
              className={`nav-link${page === n ? ' active' : ''}`}
              onClick={() => onNavigate(n)}
            >
              {n}
            </button>
          ))}
        </div>

        <button type="button" className="btn btn-primary btn-sm nav-cta" onClick={() => onNavigate('Contact')}>
          💬 免费咨询
        </button>

        <button
          type="button"
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={onToggleMenu}
          aria-label="Menu"
        >
          <span className="hbar" />
          <span className="hbar" />
          <span className="hbar" />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <div className="mobile-menu-inner">
          {NAV.map((n) => (
            <button
              key={n}
              type="button"
              className={`mob-link${page === n ? ' active' : ''}`}
              onClick={() => onNavigate(n)}
            >
              {n}
            </button>
          ))}
          <button type="button" className="btn btn-primary btn-full mt-1" onClick={() => onNavigate('Contact')}>
            💬 免费咨询方案
          </button>
        </div>
      </div>
    </nav>
  )
}
