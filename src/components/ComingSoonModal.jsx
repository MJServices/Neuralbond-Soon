import { useEffect, useRef, useState } from 'react'

const ComingSoonModal = ({ open, onClose }) => {
  const dialogRef = useRef(null)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (open && dialogRef.current) dialogRef.current.focus()
  }, [open])

  const subscribe = async () => {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())
    if (!valid) { setStatus('error'); return }
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email })
      })
      const json = await res.json()
      setStatus(json.ok ? 'success' : 'error')
      if (json.ok) setEmail('')
    } catch { setStatus('error') }
  }

  return (
    <div className={`modal ${open ? 'modal--open' : ''}`} aria-hidden={!open}>
      <div className="modal__overlay" onClick={onClose} />
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Coming Soon"
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className="modal__content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div className="btn btn--primary" style={{ width: 36, height: 36, borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>
            </div>
            <h2 className="modal__title" style={{ margin: 0 }}>Coming Soon</h2>
          </div>
          <div className="space-y-4">
            <p className="text-gray-300 text-sm">Get notified the moment we launch.</p>
            <div className="flex items-center gap-2">
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl glass-effect border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
              <button onClick={subscribe} className="btn btn--primary">Notify Me</button>
            </div>
            {status === 'success' && <div className="text-green-400 text-sm">You are on the list.</div>}
            {status === 'error' && <div className="text-pink-400 text-sm">Enter a valid email.</div>}
          </div>
          <div className="modal__actions">
            <button className="btn btn--primary" onClick={onClose}>Dismiss</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ComingSoonModal