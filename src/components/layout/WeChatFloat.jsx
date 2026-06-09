import { useState, useEffect } from 'react'
import { WECHAT_ID } from '../../data/constants'
import WeChatQR from '../shared/WeChatQR'

export default function WeChatFloat() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        className="wechat-float"
        title="微信咨询"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="wechat-float-icon">💬</span>
        <span className="wechat-float-label">微信咨询</span>
      </button>

      {open && (
        <div className="wechat-popup-backdrop" onClick={() => setOpen(false)} role="presentation">
          <div
            className="wechat-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wechat-popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="wechat-popup-close" aria-label="关闭" onClick={() => setOpen(false)}>
              ×
            </button>
            <h3 id="wechat-popup-title" className="wechat-popup-title">
              微信扫码咨询
            </h3>
            <p className="wechat-popup-sub">添加微信，2小时内出方案，全程中文沟通</p>
            <WeChatQR size={180} />
            <p className="wechat-popup-id">
              微信号：<strong>{WECHAT_ID}</strong>
            </p>
          </div>
        </div>
      )}
    </>
  )
}
