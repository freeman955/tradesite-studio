import { PORTFOLIO_ITEMS } from '../data/constants'
import Reveal from './shared/Reveal'

const badgeStyle = {
  position: 'absolute',
  top: 12,
  right: 12,
  color: '#fff',
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 11,
  fontWeight: 700,
  zIndex: 2,
}

function PortfolioPreview({ item }) {
  const src = item.screenshot || item.image
  if (!src) return null

  const isLive = Boolean(item.liveUrl)
  const Wrapper = isLive ? 'a' : 'div'
  const wrapperProps = isLive
    ? {
        href: item.liveUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : {}

  return (
    <Wrapper
      {...wrapperProps}
      style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}
    >
      <img
        src={src}
        alt={item.title}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: isLive ? 'top center' : 'center',
          display: 'block',
        }}
      />
      <span
        style={{
          ...badgeStyle,
          background: isLive ? 'rgba(0,200,150,.9)' : 'rgba(26,92,255,.88)',
        }}
      >
        {isLive ? '✓ 真实上线' : '行业演示站'}
      </span>
    </Wrapper>
  )
}

export default function Portfolio({ goTo }) {
  return (
    <div>
      <section className="section bg-light">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">案例展示</span>
              <h1 className="section-title">真实上线案例 · 行业演示站</h1>
              <p className="section-sub">
                一个真实案例，胜过十个数据。EcoFlow Water Solutions 是我们为客户建设的真实外贸官网，已在Google收录。
              </p>
            </div>
          </Reveal>

          <div className="grid-1" style={{ maxWidth: 900, margin: '0 auto', gap: '2rem' }}>
            {PORTFOLIO_ITEMS.map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="portfolio-card">
                  <div className="portfolio-img">
                    <PortfolioPreview item={item} />
                  </div>
                  <div className="portfolio-meta">
                    <span className="portfolio-tag">{item.tag}</span>
                    <h3 className="portfolio-title">{item.title}</h3>
                    <p className="portfolio-desc">{item.desc}</p>
                    <div className="portfolio-stats">
                      {item.stats.map((s, j) => (
                        <div className="port-stat" key={j}>
                          <span className="port-stat-num">{s.n}</span>
                          <span className="port-stat-label">{s.l}</span>
                        </div>
                      ))}
                    </div>
                    {item.liveDemo && (
                      <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            查看 Live Demo →
                          </a>
                        )}
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => goTo('Contact')}>
                          为我的行业也建一个 →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="text-center mt-6">
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: '.75rem' }}>想看你所在行业的演示？</h3>
              <p style={{ fontSize: 15, color: 'var(--text-2)', marginBottom: '1.5rem' }}>
                告诉我们你的产品类目，我们可以为你定制一个行业演示站参考。
              </p>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => goTo('Contact')}>
                申请行业演示
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
