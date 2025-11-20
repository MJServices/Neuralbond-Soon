import { useRef } from "react";

const features = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    title: "AI Companion",
    description:
      "Emotionally intelligent conversations with personalized AI that learns and grows with you.",
    isNew: true,
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    title: "Personalized Profiles",
    description:
      "Customize your AI companion experience and manage your preferences to create the perfect match.",
    isNew: false,
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: "Progress Tracking",
    description:
      "Track your growth, achievements, and relationship development with detailed analytics.",
    isNew: false,
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    title: "Learning Center",
    description:
      "Expand your knowledge with expert-designed courses and interactive lessons.",
    isNew: true,
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
        />
      </svg>
    ),
    title: "Customizable Settings",
    description:
      "Manage your account, privacy, and data preferences with comprehensive control.",
    isNew: false,
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "Safe & Private",
    description:
      "Your privacy is important. All interactions are confidential and secure.",
    isNew: false,
  },
];

const Features = () => {
  const cardsRef = useRef([]);

  return (
    <section
      id="features"
      className="relative w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="type-title text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Intelligent Features</span>
          </h2>
          <p className="type-subtitle text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Discover the advanced capabilities that make your AI companion truly
            unique
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width;
                const y = (e.clientY - r.top) / r.height;
                e.currentTarget.style.setProperty("--mx", `${x * 100}%`);
                e.currentTarget.style.setProperty("--my", `${y * 100}%`);
                e.currentTarget.style.setProperty(
                  "--rx",
                  `${(0.5 - y) * 8}deg`
                );
                e.currentTarget.style.setProperty(
                  "--ry",
                  `${(x - 0.5) * 10}deg`
                );
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.removeProperty("--mx");
                e.currentTarget.style.removeProperty("--my");
                e.currentTarget.style.removeProperty("--rx");
                e.currentTarget.style.removeProperty("--ry");
              }}
              className="card"
            >
              {feature.isNew && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-gradient-primary text-white text-xs font-semibold rounded-full">
                  New
                </div>
              )}
              <div className="card__bg" />
              <div className="card__shine" />
              <div className="card__icon mb-4">{feature.icon}</div>
              <h3 className="card__title text-xl md:text-2xl mb-3">
                {feature.title}
              </h3>
              <p className="card__desc leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
