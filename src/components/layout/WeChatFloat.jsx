export default function WeChatFloat({ onContact }) {
  return (
    <button type="button" className="wechat-float" title="微信咨询" onClick={onContact}>
      <span className="wechat-float-icon">💬</span>
      <span className="wechat-float-label">微信咨询</span>
    </button>
  )
}
