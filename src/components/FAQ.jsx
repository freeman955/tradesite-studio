import { FAQS } from '../data/constants'
import Reveal from './shared/Reveal'
import FAQItem from './shared/FAQItem'

export default function FAQ() {
  return (
    <section className="section">
      <div className="container container-sm">
        <Reveal>
          <div className="text-center mb-4">
            <span className="section-label">FAQ</span>
            <h2 className="section-title">Common Questions</h2>
          </div>
        </Reveal>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {FAQS.map((f, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <FAQItem item={f} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
