const Navigation = ({ onNavigate }) => {
  const handleClick = (e) => {
    e.preventDefault()
    if (onNavigate) onNavigate()
  }

  return (
    <nav className="nav fixed top-0 left-0 right-0 w-full border-b border-gray-800/50" style={{ zIndex: 1000 }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-primary rounded-lg flex items-center justify-center glow-effect">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div>
              <div className="text-sm md:text-base font-bold text-gradient">Neuralbond</div>
              <div className="text-[10px] md:text-xs text-green-400">AI System Online</div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <a href="#features" className="nav__link" onClick={handleClick}>Features</a>
            <a href="#pricing" className="nav__link" onClick={handleClick}>Pricing</a>
            <a href="#updates" className="nav__link" onClick={handleClick}>Updates</a>
            <a href="#blog" className="nav__link" onClick={handleClick}>Blog</a>
          </div>

          <div className="flex items-center space-x-3">
            <button className="btn btn--primary hover-lift" onClick={handleClick}>Explore</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
