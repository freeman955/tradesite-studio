import BrowserMockup from './shared/BrowserMockup'
import { ECOFLOW_DEMO_URL } from '../data/constants'

export default function Hero({ goTo }) {
  return (
    <div className="hero">
      <div className="hero-pattern" />
      <div className="hero-grid" />
      <div className="hero-body">
        <div>
          <div className="badge-row anim-fade-up anim-delay-1">
            <span className="badge badge-blue">🇨🇳 专为中国外贸企业</span>
            <span className="badge badge-green">⚡ 3-5天上线</span>
          </div>
          <h1 className="hero-h1 anim-fade-up anim-delay-2">
            外贸建站 · Google SEO
            <br />
            <span className="highlight">帮工厂获取海外询盘</span>
          </h1>
          <p className="hero-sub anim-fade-up anim-delay-3">
            专业英文官网 + Google收录优化 + Facebook广告追踪
            <br />
            让海外买家主动找到你，从看到网站到发出询盘。
          </p>
          <div className="hero-btns anim-fade-up anim-delay-4">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => goTo('Contact')}>
              💬 免费咨询方案
            </button>
            <button type="button" className="btn btn-outline btn-lg" onClick={() => goTo('Pricing')}>
              查看套餐价格 →
            </button>
          </div>
          <div className="hero-trust anim-fade-up anim-delay-5">
            <div className="trust-item">
              <span className="trust-icon">✅</span>定金启动，验收付尾款
            </div>
            <div className="trust-item">
              <span className="trust-icon">✅</span>30天不满意全额退款
            </div>
            <div className="trust-item">
              <span className="trust-icon">✅</span>源码账号全部归你
            </div>
          </div>
        </div>
        <div className="anim-fade-up anim-delay-3" style={{ marginTop: '2rem' }}>
          <BrowserMockup />
          <div
            style={{
              textAlign: 'center',
              marginTop: '1rem',
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontSize: 13,
                color: 'var(--text-2)',
                background: 'var(--surface)',
                padding: '6px 12px',
                borderRadius: 8,
                border: '1px solid var(--border)',
              }}
            >
              ✓ 真实案例 · EcoFlow Water Solutions（
              <a
                href={ECOFLOW_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--brand)', textDecoration: 'underline' }}
              >
                已上线
              </a>
              ）
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
