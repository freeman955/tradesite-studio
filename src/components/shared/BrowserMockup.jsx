import { ECOFLOW_DEMO_URL, ECOFLOW_SCREENSHOT } from '../../data/constants'

export default function BrowserMockup() {
  return (
    <a
      href={ECOFLOW_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="browser-mock"
      style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
    >
      <div className="browser-bar">
        <div className="browser-dots">
          <span className="bdot bdot-r" />
          <span className="bdot bdot-y" />
          <span className="bdot bdot-g" />
        </div>
        <div className="browser-url">ecoflow-water.netlify.app</div>
      </div>
      <div className="browser-content browser-content-screenshot">
        <img
          src={ECOFLOW_SCREENSHOT}
          alt="EcoFlow Water Solutions 外贸官网"
          className="browser-screenshot"
        />
        <span className="mini-tag">🟢 Live</span>
      </div>
    </a>
  )
}
