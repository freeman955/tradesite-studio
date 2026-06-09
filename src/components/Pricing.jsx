import { PRICING_PLANS, AD_PROMO_ITEMS, OPS_SERVICES, ADDONS, ADDONS_MOBILE } from '../data/constants'
import Reveal from './shared/Reveal'
import Disclaimer from './layout/Disclaimer'

export default function Pricing({ goTo }) {
  return (
    <div>
      <section className="section bg-light">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">透明定价</span>
              <h1 className="section-title">一次性付款，无月租</h1>
              <p className="section-sub">没有隐藏费用。网站上线后长期有效，持续带来询盘。</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="pricing-table-wrap" style={{ maxWidth: 900, margin: '0 auto 2.5rem' }}>
              <table className="pricing-compare-table">
                <thead>
                  <tr>
                    <th
                      className="pct-header-feat"
                      style={{
                        borderRadius: '10px 0 0 0',
                        padding: '14px 16px',
                        textAlign: 'left',
                        color: 'var(--text-2)',
                        background: 'var(--surface-2)',
                      }}
                    >
                      功能对比
                    </th>
                    <th className="pct-header-s" style={{ padding: '14px 16px', background: 'var(--surface-2)', color: 'var(--text)' }}>
                      🌱 入门版
                      <br />
                      <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--brand)' }}>¥999</span>
                    </th>
                    <th className="pct-header-m" style={{ padding: '14px 16px', background: 'var(--brand)', color: '#fff' }}>
                      ⭐ 标准版
                      <br />
                      <span style={{ fontSize: 18, fontWeight: 800 }}>¥2,999</span>
                      <br />
                      <span style={{ fontSize: 11, opacity: 0.8, fontWeight: 400 }}>最受欢迎</span>
                    </th>
                    <th
                      className="pct-header-g"
                      style={{ padding: '14px 16px', background: '#1a1f36', color: '#fff', borderRadius: '0 10px 0 0' }}
                    >
                      🚀 增长版
                      <br />
                      <span style={{ fontSize: 18, fontWeight: 800 }}>¥4,999</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['页面数量', '5页', '10页', '不限'],
                    ['英文文案撰写', '✅', '✅', '✅ 人工专业'],
                    ['移动端设计', '✅', '✅', '✅ 定制'],
                    ['SSL证书+主机', '1年', '1年', '1年'],
                    ['Google SEO优化', '基础', '✅ 完整', '✅ 完整'],
                    ['产品目录', '—', '50款', '不限'],
                    ['GA4 + Facebook Pixel', '—', '✅', '✅'],
                    ['中英双语', '—', '✅', '✅ 最多5语'],
                    ['SEO监控报告', '—', '3个月', '6个月'],
                    ['广告代投', '—', '—', '✅ Google/FB'],
                    ['定制CRM对接', '—', '—', '✅'],
                    ['交付周期', '3-5天', '3-5天', '5-7天'],
                  ].map(([feat, s, m, g], i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : 'var(--surface-2)' }}>
                      <td style={{ padding: '11px 16px', fontWeight: 500, color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                        {feat}
                      </td>
                      <td style={{ padding: '11px 16px', textAlign: 'center', color: 'var(--text-2)', borderBottom: '1px solid var(--border)' }}>
                        {s}
                      </td>
                      <td
                        style={{
                          padding: '11px 16px',
                          textAlign: 'center',
                          color: 'var(--accent-dark)',
                          fontWeight: 600,
                          background: 'rgba(26,92,255,.04)',
                          borderBottom: '1px solid var(--border)',
                        }}
                      >
                        {m}
                      </td>
                      <td style={{ padding: '11px 16px', textAlign: 'center', color: 'var(--text-2)', borderBottom: '1px solid var(--border)' }}>
                        {g}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td style={{ padding: '14px 16px', borderTop: '2px solid var(--border)' }} />
                    <td style={{ padding: '14px 16px', textAlign: 'center', borderTop: '2px solid var(--border)' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => goTo('Contact')}>
                        咨询
                      </button>
                    </td>
                    <td
                      style={{
                        padding: '14px 16px',
                        textAlign: 'center',
                        background: 'rgba(26,92,255,.04)',
                        borderTop: '2px solid var(--brand)',
                      }}
                    >
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => goTo('Contact')}>
                        立即咨询 →
                      </button>
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'center', borderTop: '2px solid var(--border)' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => goTo('Contact')}>
                        联系咨询
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="grid-3" style={{ maxWidth: 1000, margin: '0 auto', alignItems: 'stretch' }}>
            {PRICING_PLANS.map((plan, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className={`pricing-card${plan.featured ? ' featured' : ''}`} style={{ position: 'relative' }}>
                  {plan.featured && <div className="pricing-popular">⭐ 最受欢迎</div>}
                  <div className="pricing-name">{plan.name}</div>
                  <div className="pricing-price">{plan.price}</div>
                  <div className="pricing-period">{plan.period}</div>
                  <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: '1.25rem' }}>{plan.desc}</p>
                  <button
                    type="button"
                    className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-full`}
                    onClick={() => goTo('Contact')}
                  >
                    {plan.cta} →
                  </button>
                  <div className="pricing-divider" />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {plan.features.map(([inc, feat], j) => (
                      <div className="pricing-feature" key={j}>
                        <span className={inc ? 'pricing-check' : 'pricing-x'}>{inc ? '✓' : '–'}</span>
                        <span style={{ opacity: inc ? 1 : 0.5 }}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="text-center mt-5">
              <p style={{ fontSize: 14, color: 'var(--text-2)', marginBottom: '1rem' }}>💬 不确定选哪个套餐？</p>
              <button type="button" className="btn btn-primary" onClick={() => goTo('Contact')}>
                微信免费咨询，2小时内出方案
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="ad-promo-banner">
              <div className="ad-promo-title">🎁 建站客户专享优惠 · 同时购买广告代投立享折扣</div>
              <div className="ad-promo-grid">
                {AD_PROMO_ITEMS.map((item, i) => (
                  <div className="ad-promo-item" key={i}>
                    <div className="ad-promo-plan">{item.plan}</div>
                    <div className="ad-promo-save">{item.save}</div>
                    <div className="ad-promo-save-label">{item.label}</div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-2)', marginTop: '1rem', lineHeight: 1.7 }}>
                帮助你降低首次合作成本，实现<strong>网站 + 广告一体化运营</strong>。广告费由客户自行充值，代投服务费享受首月折扣。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container container-sm">
          <Reveal>
            <div className="text-center mb-4">
              <h2 className="section-title">为什么不直接用模板自己建？</h2>
              <p className="section-sub">通用模板缺少外贸买家真正需要的内容。以下是专业外贸建站的核心差异：</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ background: 'var(--brand)', color: '#fff' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', borderRadius: '10px 0 0 0' }}>对比项</th>
                    <th style={{ padding: '12px 16px', textAlign: 'center' }}>TradeSite Studio</th>
                    <th style={{ padding: '12px 16px', textAlign: 'center', borderRadius: '0 10px 0 0' }}>自建模板</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['外贸英文文案', '✅', '❌'],
                    ['Google SEO优化', '✅', '⚠️ 基础'],
                    ['移动端适配', '✅', '⚠️ 不稳定'],
                    ['行业专属内容', '✅', '❌'],
                    ['询盘表单+追踪', '✅', '❌'],
                    ['上线周期', '3-5天', '2-4周'],
                    ['技术维护', '✅ 含在内', '❌ 自己搞'],
                  ].map(([feat, us, diy], i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 500 }}>{feat}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--accent-dark)', fontWeight: 600 }}>{us}</td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--text-3)' }}>{diy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container container-sm text-center">
          <Reveal>
            <div style={{ fontSize: 64, marginBottom: '1rem' }}>🛡️</div>
            <h2 className="section-title">30天不满意，全额退款</h2>
            <p className="section-sub">网站上线后30天内，若对交付结果不满意，全额退款，无需理由。我们用结果说话。</p>
            <div className="mt-4">
              <button type="button" className="btn btn-primary btn-lg" onClick={() => goTo('Contact')}>
                零风险开始 →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">持续运营</span>
              <h2 className="section-title">持续运营服务</h2>
              <p className="section-sub">让网站持续获得询盘，而不仅仅是上线。</p>
            </div>
          </Reveal>
          <div className="grid-3">
            {OPS_SERVICES.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="ops-card">
                  <div className="ops-card-icon">{s.icon}</div>
                  <div className="ops-card-name">{s.name}</div>
                  <div className="ops-card-price">
                    {s.price}
                    <small>{s.unit}</small>
                  </div>
                  <ul className="ops-list">
                    {s.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                  <div className="ops-tag">{s.tag}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="text-center mt-5">
              <button type="button" className="btn btn-primary" onClick={() => goTo('Contact')}>
                💬 咨询运营方案
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container container-sm">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">增值服务</span>
              <h2 className="section-title">增值服务 Add-ons</h2>
              <p className="section-sub">根据业务需求灵活选配，按需购买。</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="addons-desktop" style={{ width: '100%' }}>
              <table className="addons-table">
                <thead>
                  <tr>
                    <th>服务项目</th>
                    <th style={{ textAlign: 'right', borderRadius: '0 10px 0 0' }}>参考价格</th>
                  </tr>
                </thead>
                <tbody>
                  {ADDONS.map(([name, price], i) => (
                    <tr key={i}>
                      <td>{name}</td>
                      <td>{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="addons-mobile">
              {ADDONS_MOBILE.map(([name, price], i) => (
                <div className="addon-card" key={i}>
                  <span className="addon-card-name">{name}</span>
                  <span className="addon-card-price">{price}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="text-center mt-4">
              <button type="button" className="btn btn-outline" onClick={() => goTo('Contact')}>
                按需定制，联系咨询 →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <Disclaimer />
    </div>
  )
}
