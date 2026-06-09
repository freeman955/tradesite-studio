import { WECHAT_QR } from '../../data/constants'

export default function WeChatQR({ size = 100, alt = '微信二维码' }) {
  return (
    <div className="wechat-qr" style={{ width: size, height: size }}>
      <img
        src={WECHAT_QR}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 8, display: 'block' }}
      />
    </div>
  )
}
