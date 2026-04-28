import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';
import { SiBookingdotcom } from 'react-icons/si';
import { useScrollReveal } from '../hooks/useScrollReveal';

const socials = [
  { icon: FaFacebookF, name: 'Facebook', handle: '@VillaOneHikkaduwa', url: 'https://www.facebook.com', gradient: 'from-blue-500 to-blue-700' },
  { icon: FaInstagram, name: 'Instagram', handle: '@villaone.hikkaduwa', url: 'https://www.instagram.com', gradient: 'from-pink-500 via-red-500 to-yellow-500' },
  { icon: FaTiktok, name: 'TikTok', handle: '@villaonehikkaduwa', url: 'https://www.tiktok.com', gradient: 'from-gray-900 to-gray-700' },
  { icon: SiBookingdotcom, name: 'Booking.com', handle: 'Villa One Hikkaduwa', url: 'https://www.booking.com', gradient: 'from-blue-600 to-blue-800' },
];

export default function Social() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-br from-sky-900 via-sky-800 to-sky-900 w-full overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sand-400/10 rounded-full blur-3xl" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 bg-sand-400 rounded-full" />
            <span className="text-sand-200 text-sm font-semibold tracking-wide uppercase">Stay Connected</span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Follow Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-sand-300">Journey</span>
          </h2>
          <p className="text-sky-200/80 text-lg">Stay updated with the latest from Villa One.</p>
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children ${isVisible ? 'visible' : ''}`}>
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
              className="group block p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white hover:border-gray-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-all duration-300`}>
                <s.icon className="text-white text-xl" />
              </div>
              <h3 className="text-white group-hover:text-gray-900 font-bold text-lg mb-1 transition-colors">{s.name}</h3>
              <p className="text-sky-300/70 group-hover:text-gray-500 text-sm transition-colors">{s.handle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
