import { NAV, WECHAT_ID, CONTACT_EMAIL } from '../../data/constants'

export default function Footer({ onNavigate }) {
  return (
    <footer style={{ background: '#1a1f36', color: 'rgba(255,255,255,.7)', padding: '3rem 1rem 1.5rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#fff',
                fontFamily: "'Space Grotesk', sans-serif",
                marginBottom: '.75rem',
              }}
            >
              TradeSite<span style={{ color: 'var(--accent)' }}>Studio</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>
              专业外贸建站 · Google SEO优化 · 广告代投，帮助中国工厂和外贸公司开拓海外市场。
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            {[
              { title: '服务', links: ['Home', 'Pricing', 'Portfolio', 'About', 'Contact'] },
              {
                title: '联系我们',
                links: [`微信：${WECHAT_ID}`, `邮箱：${CONTACT_EMAIL}`, '响应时间：2小时内', '远程服务·全国均可'],
              },
            ].map((col) => (
              <div key={col.title}>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'rgba(255,255,255,.4)',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                  }}
                >
                  {col.title}
                </p>
                {col.links.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      if (NAV.includes(l)) onNavigate(l)
                    }}
                    style={{
                      display: 'block',
                      fontSize: 13,
                      color: 'rgba(255,255,255,.65)',
                      marginBottom: 8,
                      background: 'none',
                      border: 'none',
                      cursor: NAV.includes(l) ? 'pointer' : 'default',
                      fontFamily: 'inherit',
                      padding: 0,
                      textAlign: 'left',
                      transition: 'color .18s',
                    }}
                    onMouseOver={(e) => {
                      if (NAV.includes(l)) e.currentTarget.style.color = '#fff'
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = 'rgba(255,255,255,.65)'
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,.1)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p style={{ fontSize: 12 }}>© 2025 TradeSite Studio. All rights reserved.</p>
          <p style={{ fontSize: 12 }}>🔒 SSL Secured · 30-Day Guarantee</p>
        </div>
      </div>
    </footer>
  )
}
