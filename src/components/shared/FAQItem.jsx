import { useState } from 'react'

export default function FAQItem({ item }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="faq-item">
      <button type="button" className="faq-q" onClick={() => setOpen((o) => !o)}>
        <span>{item.q}</span>
        <span className={`faq-icon${open ? ' open' : ''}`}>+</span>
      </button>
      <div className={`faq-a${open ? ' open' : ''}`}>
        <div className="faq-a-inner">{item.a}</div>
      </div>
    </div>
  )
}
