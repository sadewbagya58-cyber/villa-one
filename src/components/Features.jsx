import { FaWifi, FaSnowflake, FaSwimmingPool, FaUmbrellaBeach, FaConciergeBell } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  {
    icon: FaWifi,
    title: 'High-Speed WiFi',
    description: 'Stay connected with complimentary high-speed internet throughout the property.',
    color: 'from-sky-400 to-sky-600',
  },
  {
    icon: FaSnowflake,
    title: 'AC Rooms',
    description: 'Every room is equipped with modern air conditioning for your utmost comfort.',
    color: 'from-sky-300 to-sky-500',
  },
  {
    icon: FaSwimmingPool,
    title: 'Swimming Pool',
    description: 'Take a refreshing dip in our private pool surrounded by tropical greenery.',
    color: 'from-sky-500 to-sky-700',
  },
  {
    icon: FaUmbrellaBeach,
    title: 'Near the Beach',
    description: 'Just minutes from Hikkaduwa\'s famous golden beaches and coral reefs.',
    color: 'from-sand-400 to-sand-600',
  },
  {
    icon: FaConciergeBell,
    title: '24/7 Service',
    description: 'Our dedicated team is available around the clock to cater to your every need.',
    color: 'from-sand-500 to-sand-700',
  },
];

export default function Features() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="features" className="relative py-24 sm:py-32 bg-gradient-to-b from-sky-50 to-white w-full overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100/50 rounded-full blur-3xl" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-sky-100 mb-6">
            <span className="w-2 h-2 bg-sand-400 rounded-full" />
            <span className="text-sky-600 text-sm font-semibold tracking-wide uppercase">Our Amenities</span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need for a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sand-500 to-sand-700">
              Perfect Stay
            </span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Villa One offers world-class amenities designed to make your tropical getaway truly exceptional.
          </p>
        </div>

        {/* Features Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 stagger-children ${isVisible ? 'visible' : ''}`}>
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-sky-100/50 hover:-translate-y-2 transition-all duration-500 ${
                index === features.length - 1 && features.length % 3 !== 0
                  ? 'sm:col-span-2 lg:col-span-1'
                  : ''
              }`}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <feature.icon className="text-white text-2xl" />
              </div>

              {/* Content */}
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>

              {/* Hover accent line */}
              <div className={`absolute bottom-0 left-8 right-8 h-1 rounded-full bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
