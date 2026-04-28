import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Rooms', href: '#rooms' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact Us', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-500 flex justify-center ${
        scrolled
          ? 'glass-dark shadow-2xl py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Villa One Hikkaduwa Logo"
            className="h-12 w-12 rounded-full object-cover border-2 border-sand-400/50 shadow-lg group-hover:scale-110 transition-transform duration-300"
          />
          <div className="hidden sm:block">
            <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white drop-shadow-lg">
              Villa One
            </span>
            <span className="block text-[10px] tracking-[0.3em] text-sky-200 uppercase -mt-1">
              Hikkaduwa
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="relative px-4 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors duration-300 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-sand-400 group-hover:w-3/4 transition-all duration-300 rounded-full" />
            </a>
          ))}
          <a
            href="https://www.booking.com"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-6 py-2.5 bg-gradient-to-r from-sand-500 to-sand-600 text-white text-sm font-semibold rounded-full hover:from-sand-400 hover:to-sand-500 transition-all duration-300 shadow-lg hover:shadow-sand-500/30 hover:scale-105"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl p-2 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full glass-dark transition-all duration-500 overflow-hidden ${
          isOpen ? 'max-h-96 border-t border-sky-500/20' : 'max-h-0'
        }`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="px-4 py-3 text-white/90 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://www.booking.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-6 py-3 bg-gradient-to-r from-sand-500 to-sand-600 text-white text-sm font-semibold rounded-full text-center hover:from-sand-400 hover:to-sand-500 transition-all duration-300"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}
