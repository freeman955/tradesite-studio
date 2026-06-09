import { DISCLAIMER_ITEMS } from '../../data/constants'

export default function Disclaimer() {
  return (
    <div className="disclaimer-section">
      <div className="disclaimer-inner">
        <div className="disclaimer-title">服务说明</div>
        <ul className="disclaimer-list">
          {DISCLAIMER_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
