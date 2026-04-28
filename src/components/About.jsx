import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-white w-full overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sand-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div ref={ref} className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className={`relative mx-auto w-full max-w-lg lg:max-w-none reveal-left ${isVisible ? 'visible' : ''}`}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800&auto=format&fit=crop"
                alt="Hikkaduwa beach aerial view"
                className="w-full h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/40 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-4 right-4 sm:-bottom-6 sm:right-6 lg:-bottom-6 lg:-right-6 bg-white rounded-2xl shadow-2xl p-5 sm:p-6 max-w-[180px] sm:max-w-[200px] animate-float z-10">
              <p className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-sky-600">5+</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">Years of Hospitality Excellence</p>
            </div>
            {/* Decorative Border */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-sand-300/50 -z-10 hidden lg:block" />
          </div>

          {/* Content Side */}
          <div className={`text-center lg:text-left reveal-right ${isVisible ? 'visible' : ''}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 mb-6">
              <span className="w-2 h-2 bg-sky-400 rounded-full" />
              <span className="text-sky-600 text-sm font-semibold tracking-wide uppercase">About Us</span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              A Tropical Haven in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-sky-700">
                Gonapinuwala
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              Nestled in the serene village of Gonapinuwala, <strong className="text-gray-800">Villa One</strong> offers 
              an exclusive tropical retreat just minutes from the world-renowned Hikkaduwa beach. 
              Our villa combines modern luxury with authentic Sri Lankan charm, providing guests 
              with an unforgettable escape surrounded by lush tropical gardens.
            </p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
              Whether you're seeking the thrill of surfing at Hikkaduwa's famous coral reefs or 
              the tranquility of our private pool, Villa One is your gateway to the best of 
              Sri Lanka's southern coast.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-md mx-auto lg:mx-0 lg:max-w-none">
              {[
                { value: '2 min', label: 'To Beach' },
                { value: '100%', label: 'Satisfaction' },
                { value: '24/7', label: 'Service' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-3 sm:p-4 rounded-2xl bg-gradient-to-b from-sky-50 to-white border border-sky-100">
                  <p className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold text-sky-600">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
