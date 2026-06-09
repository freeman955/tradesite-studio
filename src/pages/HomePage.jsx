import Hero from '../components/Hero'
import Services from '../components/Services'
import FAQ from '../components/FAQ'
import Reveal from '../components/shared/Reveal'
import WeChatQR from '../components/shared/WeChatQR'
import { WECHAT_ID } from '../data/constants'

export default function HomePage({ goTo }) {
  return (
    <div>
      <Hero goTo={goTo} />
      <Services />

      <FAQ />

      <section className="section bg-light">
        <div className="container">
          <Reveal>
            <div className="wechat-box">
              <WeChatQR size={100} />
              <div className="wechat-text">
                <h3>微信扫码，免费咨询方案</h3>
                <p>扫描二维码添加微信，中文沟通你的建站需求，2小时内出具定制报价方案。</p>
                <p style={{ marginTop: 8, fontSize: 13, opacity: 0.9 }}>微信号：{WECHAT_ID}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cta-section section">
        <div className="container cta-inner">
          <Reveal>
            <p className="section-label" style={{ color: 'rgba(255,255,255,.7)', background: 'rgba(255,255,255,.15)' }}>
              立即开始
            </p>
            <h2 className="cta-title">准备好让海外买家找到你了吗？</h2>
            <p className="cta-sub">专业外贸官网 · Google SEO · 广告代投 · 全程中文服务</p>
            <div className="cta-btns">
              <button
                type="button"
                className="btn"
                style={{ background: '#fff', color: 'var(--brand)', padding: '16px 32px', fontSize: 16, fontWeight: 800 }}
                onClick={() => goTo('Contact')}
              >
                💬 免费咨询方案
              </button>
              <button
                type="button"
                className="btn btn-outline"
                style={{ borderColor: 'rgba(255,255,255,.5)', color: '#fff', padding: '14px 28px', fontSize: 15 }}
                onClick={() => goTo('Pricing')}
              >
                查看套餐价格
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
