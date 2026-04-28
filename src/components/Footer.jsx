import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Rooms', href: '#rooms' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-gray-950 text-white w-full overflow-hidden flex flex-col items-center">
      {/* Top gradient line */}
      <div className="h-1 bg-gradient-to-r from-sky-500 via-sand-400 to-sky-500" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 text-center sm:text-left">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6 justify-center sm:justify-start">
              <img src="/logo.png" alt="Villa One" className="h-12 w-12 rounded-full object-cover border-2 border-sand-400/30" />
              <div>
                <span className="font-[family-name:var(--font-playfair)] text-xl font-bold">Villa One</span>
                <span className="block text-[10px] tracking-[0.3em] text-sky-400 uppercase -mt-1">Hikkaduwa</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your private paradise in the heart of Hikkaduwa, Sri Lanka. Experience luxury, comfort, and tropical bliss.
            </p>
            <div className="flex gap-3 justify-center sm:justify-start">
              {[
                { icon: FaFacebookF, url: 'https://facebook.com' },
                { icon: FaInstagram, url: 'https://instagram.com' },
                { icon: FaTiktok, url: 'https://tiktok.com' },
              ].map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300">
                  <s.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={(e) => handleClick(e, link.href)}
                    className="text-gray-400 hover:text-sky-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500/50 group-hover:bg-sky-400 transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-sky-400 mt-1 shrink-0" />
                <span className="text-gray-400 text-sm">Gonapinuwala, Hikkaduwa, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-sky-400 shrink-0" />
                <a href="tel:+94771234567" className="text-gray-400 hover:text-sky-400 transition-colors text-sm">+94 77 123 4567</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-sky-400 shrink-0" />
                <a href="mailto:info@villaone.lk" className="text-gray-400 hover:text-sky-400 transition-colors text-sm">info@villaone.lk</a>
              </li>
            </ul>
          </div>

          {/* Book Direct */}
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold mb-6">Book Direct</h3>
            <p className="text-gray-400 text-sm mb-6">Get the best rates when you book directly with us.</p>
            <a href="https://www.booking.com" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-gradient-to-r from-sand-500 to-sand-600 text-white font-semibold rounded-full hover:from-sand-400 hover:to-sand-500 transition-all duration-300 shadow-lg text-sm">
              Book on Booking.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Villa One Hikkaduwa. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs flex items-center gap-1.5">
            Designed & Developed by{' '}
            <a href="https://auraweb.lk" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 font-semibold transition-colors">
              AuraWeb Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
