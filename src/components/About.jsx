import { MILESTONES, TEAM } from '../data/constants'
import Reveal from './shared/Reveal'

export default function About({ goTo }) {
  return (
    <div>
      <div className="about-hero">
        <div className="container">
          <Reveal>
            <h1>
              帮中国工厂赢得
              <br />
              海外买家的信任
            </h1>
            <p>我们结合外贸行业经验与专业建站能力，帮助中国出口企业建立真正能产生询盘的英文官网，而不只是好看的展示页。</p>
          </Reveal>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }} className="mission-grid">
            <Reveal>
              <div>
                <span className="section-label">我们的使命</span>
                <h2 className="section-title">每家中国工厂都值得拥有专业的海外网络形象</h2>
                <p style={{ color: 'var(--text-2)', lineHeight: 1.8, fontSize: 16, marginBottom: '1.5rem' }}>
                  中国有世界级的制造能力，但很多工厂因为官网不达标，在海外买家眼中是隐形的。我们正在改变这一点。
                </p>
                <p style={{ color: 'var(--text-2)', lineHeight: 1.8, fontSize: 16 }}>
                  TradeSite Studio 专注服务中国制造商、外贸公司和出口企业，帮助他们建设真正能在Google排名、赢得外商信任、带来稳定询盘的专业英文网站。
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  {
                    icon: '🎯',
                    title: '外贸买家视角',
                    desc: '我们理解欧美、中东买家在看一家工厂网站时的判断标准，并以此为核心设计每个网站。',
                  },
                  {
                    icon: '🔍',
                    title: 'SEO驱动策略',
                    desc: '建站只是第一步。我们确保你的网站能被Google收录，持续为你带来自然流量和询盘。',
                  },
                  {
                    icon: '📈',
                    title: '以询盘为目标',
                    desc: '我们的成功标准是你的询盘量，而不是页面数量。每个设计决策都以转化为导向。',
                  },
                ].map((v, i) => (
                  <div className="value-item" key={i}>
                    <div className="value-icon">{v.icon}</div>
                    <div>
                      <div className="value-title">{v.title}</div>
                      <div className="value-desc">{v.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container container-sm">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">服务流程</span>
              <h2 className="section-title">从咨询到上线，6步走完</h2>
            </div>
          </Reveal>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                left: 21,
                top: 0,
                bottom: 0,
                width: 2,
                background: 'linear-gradient(180deg,var(--brand),var(--accent))',
              }}
            />
            {MILESTONES.map((m, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', paddingBottom: '2rem', position: 'relative' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: 'var(--brand)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: 12,
                      flexShrink: 0,
                      zIndex: 1,
                      boxShadow: '0 4px 12px rgba(26,92,255,.3)',
                    }}
                  >
                    {m.year}
                  </div>
                  <div style={{ paddingTop: '0.6rem' }}>
                    <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.7 }}>{m.event}</p>
                  </div>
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
              <span className="section-label">我们的团队</span>
              <h2 className="section-title">你网站背后的专业角色</h2>
            </div>
          </Reveal>
          <div className="grid-4">
            {TEAM.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="team-card">
                  <div className="team-avatar">{t.avatar}</div>
                  <div className="team-name">{t.name}</div>
                  <div className="team-role">{t.role}</div>
                  <p className="team-bio">{t.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section section">
        <div className="container cta-inner">
          <Reveal>
            <h2 className="cta-title">准备开始合作了吗？</h2>
            <p className="cta-sub">让我们一起建设你的外贸官网，开始获取国际询盘。</p>
            <div className="cta-btns">
              <button
                type="button"
                className="btn"
                style={{ background: '#fff', color: 'var(--brand)', padding: '16px 32px', fontSize: 16, fontWeight: 800 }}
                onClick={() => goTo('Contact')}
              >
                💬 免费咨询方案
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
