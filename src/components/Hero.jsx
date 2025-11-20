const Hero = ({ onNavigate }) => {

  return (
    <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8" style={{ overflow: 'visible' }}>
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="type-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Your Perfect </span>
            <span className="text-gradient">AI Companion</span>
          </h1>

          {/* Subtitle */}
          <p className="type-subtitle text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Experience deep emotional connection with an AI that learns, grows, and adapts to you. 
            Explore, learn, and discover together in a safe, personalized environment.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button onClick={onNavigate} className="group w-full sm:w-auto px-8 py-4 bg-gradient-primary text-white rounded-xl font-semibold text-lg shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Start Chatting
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            <button onClick={onNavigate} className="w-full sm:w-auto px-8 py-4 glass-effect border border-gray-700 text-white rounded-xl font-semibold text-lg hover:border-purple-500/50 transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Create Profile
            </button>

            <button onClick={onNavigate} className="w-full sm:w-auto px-8 py-4 glass-effect border border-gray-700 text-white rounded-xl font-semibold text-lg hover:border-purple-500/50 transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Explore Learn
            </button>
          </div>

          {/* Coming Soon Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm md:text-base font-medium text-gray-200">Coming Soon</span>
          </div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-pink-500/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
    </section>
  )
}

export default Hero
