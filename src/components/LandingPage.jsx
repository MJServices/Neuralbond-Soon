import { useEffect, useRef, useState } from 'react'
import Navigation from './Navigation'
import Hero from './Hero'
import Features from './Features'
import Stats from './Stats'
import Footer from './Footer'
import ComingSoonModal from './ComingSoonModal'
import Blog from './Blog'

const LandingPage = () => {
  const [isModalOpen, setModalOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const mainRef = useRef(null)

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.style.opacity = '1'
      mainRef.current.style.visibility = 'visible'
    }
  }, [])

  const openModal = () => setModalOpen(true)
  const closeModal = () => {
    setModalOpen(false)
    const id = Date.now()
    setToasts((t) => [...t, { id, message: 'Stay tuned — premium experience incoming.' }])
    setTimeout(() => {
      setToasts((t) => t.filter(x => x.id !== id))
    }, 3000)
  }

  return (
    <div className="relative w-full min-h-screen bg-gray-950" style={{ overflowX: 'hidden' }}>
      <ComingSoonModal open={isModalOpen} onClose={closeModal} />
      <div className="toast-container" style={{ zIndex: 1100 }}>
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <div className="toast__icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="9"/></svg>
            </div>
            <div className="toast__content">{t.message}</div>
          </div>
        ))}
      </div>
      {/* Background gradients - absolute positioning, no z-index issues */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation - simple fixed positioning */}
      <Navigation onNavigate={openModal} />

      {/* Main content - simple relative positioning */}
      <div ref={mainRef} className="relative w-full" style={{ zIndex: 2, opacity: 1, visibility: 'visible' }}>
        <Hero onNavigate={openModal} />
        <Stats />
        <Features />
        <Blog />
        <Footer onNavigate={openModal} />
      </div>
    </div>
  )
}

export default LandingPage
