import { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1920&auto=format&fit=crop"
          alt="Tropical luxury villa with pool"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-900/70 via-sky-900/40 to-sky-900/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/50 to-transparent" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-sand-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-8 transition-all duration-1000 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="w-2 h-2 bg-sand-400 rounded-full animate-pulse" />
          <span className="text-sand-200 text-sm font-medium tracking-wide">
            Luxury Villa in Sri Lanka
          </span>
        </div>

        {/* Title */}
        <h1
          className={`font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-1000 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Experience Pure Serenity at{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-200 to-sand-300">
            Villa One Hikkaduwa
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl text-sky-100/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed transition-all duration-1000 delay-400 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Your private paradise awaits in the heart of Hikkaduwa.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://www.booking.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-4 bg-gradient-to-r from-sand-500 to-sand-600 text-white font-semibold rounded-full shadow-2xl shadow-sand-500/30 hover:shadow-sand-500/50 hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Book Now</span>
            <div className="absolute inset-0 animate-shimmer rounded-full" />
          </a>
          <a
            href="#about"
            className="px-10 py-4 glass text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            Discover More
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="text-sky-200/60 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-sky-200/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-sky-300/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
