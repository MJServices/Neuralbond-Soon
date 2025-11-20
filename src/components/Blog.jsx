const posts = [
  { id: 1, title: 'Building Deeper Bonds with AI', excerpt: 'How personalized learning helps create meaningful, lasting connections.', tag: 'Insights', date: 'Nov 2025' },
  { id: 2, title: 'Privacy-First AI Companions', excerpt: 'Designing trust through transparent, privacy-centered systems.', tag: 'Security', date: 'Nov 2025' },
  { id: 3, title: 'Adaptive Emotions in AI', excerpt: 'A look at emotion modeling and how it responds to your world.', tag: 'Research', date: 'Nov 2025' },
]

const Blog = () => {
  return (
    <section id="blog" className="relative w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="type-title text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="text-white">From The </span>
            <span className="text-gradient">Neuralbond Journal</span>
          </h2>
          <p className="type-subtitle text-gray-300 max-w-2xl mx-auto mt-4">
            Ideas, research, and updates shaped for an intimate AI experience.
          </p>
        </div>

        <div className="flex flex-wrap md:flex-nowrap gap-6 md:gap-8 items-stretch justify-center">
          {posts.map((p) => (
            <article key={p.id} className="w-full md:w-1/3 glass-effect border border-gray-800/60 rounded-2xl p-6 hover:border-purple-500/40 transition-colors flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">{p.tag}</span>
                <span className="text-xs text-gray-400">{p.date}</span>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm flex-1">{p.excerpt}</p>
              <div className="mt-6 flex justify-end">
                <button className="px-4 py-2 text-sm rounded-xl border border-purple-500/40 text-purple-300 hover:text-white hover:bg-purple-500/30 transition-colors">
                  View Article
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="absolute -z-0 inset-0 pointer-events-none">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-pink-500/10 rounded-full blur-3xl" />
      </div>
    </section>
  )
}

export default Blog