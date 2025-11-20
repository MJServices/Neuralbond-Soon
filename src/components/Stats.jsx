import { useRef } from 'react'

const stats = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    value: '4.9',
    label: 'User Rating',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    value: '50k+',
    label: 'Active Users',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      </svg>
    ),
    value: '95%',
    label: 'Satisfaction Rate',
    gradient: 'from-green-500 to-teal-500',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    value: '24/7',
    label: 'Available',
    gradient: 'from-blue-500 to-cyan-500',
  },
]

const Stats = () => {
  const cardsRef = useRef([])

  return (
    <section className="relative w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="stat p-6 md:p-8 text-center relative group"
            >
              <div className="stat__ring" />
              
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${stat.gradient} mb-4 text-white relative z-10`}>
                {stat.icon}
              </div>

              {/* Value */}
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 relative z-10">
                <span data-value={stat.value}>{stat.value}</span>
              </div>

              {/* Label */}
              <div className="text-sm md:text-base text-gray-400 relative z-10">{stat.label}</div>

              <div className={`absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-5 rounded-full blur-2xl`} />
            </div>
          ))}
        </div>

        {/* Status Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
          <div className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 font-medium">v.0.1.0</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 font-medium">Neural Engine Online</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg">
            <div className="w-2 h-2 bg-gray-400 rounded-full" />
            <span className="text-gray-400 font-medium">Decoder</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
