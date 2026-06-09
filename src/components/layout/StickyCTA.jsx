export default function StickyCTA({ onContact }) {
  return (
    <div className="sticky-cta">
      <button type="button" className="btn btn-primary" style={{ flex: 1, fontSize: 14, padding: '12px' }} onClick={onContact}>
        💬 免费咨询方案
      </button>
      <button type="button" className="btn" style={{ background: '#07C160', color: '#fff', padding: '12px 16px', fontSize: 20 }} onClick={onContact}>
        💬
      </button>
    </div>
  )
}
