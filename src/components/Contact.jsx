import { useState } from 'react'
import { COLLAB_STEPS, WECHAT_ID, CONTACT_EMAIL } from '../data/constants'
import Reveal from './shared/Reveal'
import WeChatQR from './shared/WeChatQR'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    industry: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const encodeForm = (data) =>
    Object.keys(data)
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
      .join('&')

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = '请填写姓名'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = '请填写有效邮箱'
    if (!form.company.trim()) e.company = '请填写公司名称'
    return e
  }

  const submit = async () => {
    const e = validate()
    if (Object.keys(e).length) {
      setErrors(e)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm({
          'form-name': 'contact',
          'bot-field': '',
          ...form,
        }),
      })

      if (res.ok) {
        setSubmitted(true)
      } else {
        console.error('提交失败，状态码：', res.status)
        alert(`提交失败，状态码 ${res.status}，请加微信联系。`)
      }
    } catch (err) {
      console.error('网络错误：', err)
      alert('网络错误，请加微信联系。')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <section className="section bg-light">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="section-label">合作流程</span>
              <h2 className="section-title">4步开始合作</h2>
              <p className="section-sub" style={{ margin: '0 auto' }}>
                流程简单透明，全程中文沟通，无需懂技术。
              </p>
            </div>
          </Reveal>
          <div className="collab-flow" style={{ maxWidth: 900, margin: '0 auto' }}>
            {COLLAB_STEPS.map((step, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="collab-step">
                  <div className="collab-num">{step.n}</div>
                  <div className="collab-body">
                    <div className="collab-title">{step.title}</div>
                    <div className="collab-desc">{step.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.4}>
            <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-3)', marginTop: '1.5rem' }}>
              📌 网站类项目预付50%，上线验收后支付尾款。运营服务按月收费，提前7天通知可停止续费。
            </p>
          </Reveal>
        </div>
      </section>

      <div className="contact-hero">
        <div className="container container-sm text-center">
          <Reveal>
            <span className="section-label">联系我们</span>
            <h1 className="section-title">免费咨询你的建站方案</h1>
            <p className="section-sub">填写下方表单，或直接加微信。2小时内给你定制报价方案。</p>
          </Reveal>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: '1.5rem' }}>联系方式</h3>
                {[
                  { icon: '💬', label: '微信 WeChat', value: WECHAT_ID },
                  { icon: '📧', label: 'Email 邮箱', value: CONTACT_EMAIL },
                  { icon: '🕐', label: '响应时间', value: '工作日 9:00–21:00，2小时内回复' },
                  { icon: '🌏', label: '沟通语言', value: '中文 · English' },
                  { icon: '📍', label: '服务范围', value: '面向全国外贸企业（远程服务）' },
                ].map((item, i) => (
                  <div className="contact-info-item" key={i}>
                    <div className="contact-icon">{item.icon}</div>
                    <div>
                      <div className="contact-label">{item.label}</div>
                      <div className="contact-value">{item.value}</div>
                    </div>
                  </div>
                ))}

                <div style={{ marginTop: '2rem' }}>
                  <div className="wechat-box" style={{ borderRadius: 14 }}>
                    <WeChatQR size={80} />
                    <div className="wechat-text">
                      <h3 style={{ fontSize: 15 }}>微信扫码咨询</h3>
                      <p style={{ fontSize: 13 }}>添加微信 {WECHAT_ID}，2小时内出方案，全程中文沟通！</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              {submitted ? (
                <div className="success-msg">
                  <div className="icon">🎉</div>
                  <h3>收到了！我们很快联系你。</h3>
                  <p>你的需求已提交。我们将在2小时内（工作日）发送定制报价方案至你的邮箱。</p>
                  <div
                    style={{
                      marginTop: '1.25rem',
                      padding: '1rem',
                      background: 'rgba(255,255,255,.5)',
                      borderRadius: 10,
                      fontSize: 14,
                      color: 'var(--accent-dark)',
                      fontWeight: 600,
                    }}
                  >
                    💬 更快联系：添加微信 <strong>{WECHAT_ID}</strong>
                  </div>
                </div>
              ) : (
                <div className="card-flat" style={{ background: 'var(--surface-2)' }}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: '1.5rem' }}>填写需求，获取免费定制方案</h3>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">
                        你的姓名 *
                      </label>
                      <input
                        id="contact-name"
                        className="form-input"
                        placeholder="张总 / 李经理"
                        value={form.name}
                        onChange={upd('name')}
                      />
                      {errors.name && <p style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-company">
                        公司名称 *
                      </label>
                      <input
                        id="contact-company"
                        className="form-input"
                        placeholder="XX工厂 / XX外贸有限公司"
                        value={form.company}
                        onChange={upd('company')}
                      />
                      {errors.company && <p style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.company}</p>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-phone">
                        手机 / 微信号
                      </label>
                      <input
                        id="contact-phone"
                        className="form-input"
                        placeholder="138 0000 0000"
                        value={form.phone}
                        onChange={upd('phone')}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">
                        邮箱地址 *
                      </label>
                      <input
                        id="contact-email"
                        className="form-input"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={upd('email')}
                      />
                      {errors.email && <p style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.email}</p>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-industry">
                        所属行业
                      </label>
                      <select id="contact-industry" className="form-input" value={form.industry} onChange={upd('industry')}>
                        <option value="">请选择行业</option>
                        <option>工业设备/机械</option>
                        <option>化工/新材料</option>
                        <option>纺织/服装</option>
                        <option>电子/电气元器件</option>
                        <option>食品/农业</option>
                        <option>医疗/保健</option>
                        <option>建材/五金</option>
                        <option>环保设备</option>
                        <option>消费品/日用品</option>
                        <option>其他</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-budget">
                        预算范围
                      </label>
                      <select id="contact-budget" className="form-input" value={form.budget} onChange={upd('budget')}>
                        <option value="">请选择预算</option>
                        <option>入门版 – ¥999</option>
                        <option>标准版 – ¥2,999</option>
                        <option>增长版 – ¥4,999</option>
                        <option>企业定制 – 面议</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-message">
                      告诉我们你的业务情况
                    </label>
                    <textarea
                      id="contact-message"
                      className="form-input"
                      placeholder="你们主要出口什么产品？目标市场是哪些国家？对网站有什么特别要求？"
                      value={form.message}
                      onChange={upd('message')}
                    />
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-full btn-lg"
                    onClick={submit}
                    disabled={submitting}
                  >
                    {submitting ? '提交中…' : '💬 免费获取定制方案 →'}
                  </button>

                  <p style={{ fontSize: 12, color: 'var(--text-3)', textAlign: 'center', marginTop: '1rem' }}>
                    🔒 你的信息完全保密，不会有骚扰电话或营销短信。
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
