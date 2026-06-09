import { TICKER_ITEMS, TRUST_BADGES, PROCESS, TESTIMONIALS } from '../data/constants'
import Reveal from './shared/Reveal'

export default function Services() {
  return (
    <>
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <span className="ticker-item" key={i}>
              {t}
              <span className="ticker-dot" />
            </span>
          ))}
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          <Reveal>
            <div className="text-center mb-3">
              <p style={{ fontSize: 14, color: 'var(--text-2)', fontWeight: 600, marginBottom: '1.5rem' }}>
                Every website includes these essential tools — no extras, no upsells
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="trust-badges">
              {TRUST_BADGES.map((b, i) => (
                <div className="trust-badge" key={i}>
                  <span className="trust-badge-icon">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--brand)', color: '#fff' }}>
        <div className="container">
          <div className="grid-4">
            {[
              { n: '3-5天', l: '快速上线交付' },
              { n: 'Google', l: 'SEO收录优化' },
              { n: '移动端', l: '优先响应式设计' },
              { n: '询盘', l: '转化导向设计' },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: '2rem',
                      fontWeight: 800,
                      lineHeight: 1,
                      fontFamily: "'Space Grotesk', sans-serif",
                      marginBottom: 6,
                    }}
                  >
                    {s.n}
                  </div>
                  <div style={{ fontSize: 13, opacity: 0.8, fontWeight: 500 }}>{s.l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">服务流程</span>
              <h2 className="section-title">从需求到上线，全程透明</h2>
              <p className="section-sub">每个环节都在你的掌控中，无需懂技术，全程中文沟通。</p>
            </div>
          </Reveal>
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <div className="flow-steps">
              {PROCESS.map((step, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flow-step">
                    <div className="flow-line" />
                    <div className="flow-num">{step.n}</div>
                    <div className="flow-body">
                      <div className="flow-title">{step.title}</div>
                      <div className="flow-desc">{step.desc}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">客户评价</span>
              <h2 className="section-title">来自各行业外贸客户的真实反馈</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="testimonial">
                  <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                  <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.avatar}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
