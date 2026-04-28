import { FaStar, FaUsers, FaBed, FaExpand } from 'react-icons/fa';
import { useScrollReveal } from '../hooks/useScrollReveal';

const rooms = [
  {
    name: 'Deluxe Room',
    description: 'Spacious and elegantly furnished rooms with modern amenities, private balcony, and stunning garden views. Perfect for couples and solo travelers seeking comfort and style.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800&auto=format&fit=crop',
    price: 'From $85',
    perNight: '/ night',
    features: [
      { icon: FaBed, text: 'King Bed' },
      { icon: FaUsers, text: '2 Guests' },
      { icon: FaExpand, text: '35 m²' },
      { icon: FaStar, text: '4.8 Rating' },
    ],
    tag: 'Popular',
    tagColor: 'from-sky-400 to-sky-600',
  },
  {
    name: 'Suite Room',
    description: 'Our premium suites offer a separate living area, luxury bathroom with rainfall shower, and panoramic views of the tropical surroundings. The ultimate indulgence.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop',
    price: 'From $150',
    perNight: '/ night',
    features: [
      { icon: FaBed, text: 'Super King Bed' },
      { icon: FaUsers, text: '3 Guests' },
      { icon: FaExpand, text: '55 m²' },
      { icon: FaStar, text: '4.9 Rating' },
    ],
    tag: 'Premium',
    tagColor: 'from-sand-400 to-sand-600',
  },
];

export default function Rooms() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="rooms" className="relative py-24 sm:py-32 bg-white w-full overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 via-sand-400 to-sky-400" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand-50 border border-sand-200 mb-6">
            <span className="w-2 h-2 bg-sand-400 rounded-full" />
            <span className="text-sand-700 text-sm font-semibold tracking-wide uppercase">Our Rooms</span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Handcrafted Spaces for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-sky-700">
              Ultimate Relaxation
            </span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Each room at Villa One is thoughtfully designed to blend tropical elegance with modern comfort.
          </p>
        </div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {rooms.map((room, index) => (
            <div
              key={room.name}
              className={`group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-sky-100/50 transition-all duration-500 ${
                index === 0 ? 'reveal-left' : 'reveal-right'
              } ${isVisible ? 'visible' : ''}`}
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Tag */}
                <div className={`absolute top-4 right-4 px-4 py-1.5 rounded-full bg-gradient-to-r ${room.tagColor} text-white text-xs font-bold uppercase tracking-wider shadow-lg`}>
                  {room.tag}
                </div>

                {/* Price Overlay */}
                <div className="absolute bottom-4 left-4">
                  <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white">
                    {room.price}
                  </span>
                  <span className="text-white/70 text-sm ml-1">{room.perNight}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gray-900 mb-3">
                  {room.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                  {room.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {room.features.map((f) => (
                    <div key={f.text} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-sky-50/70 border border-sky-100/50">
                      <f.icon className="text-sky-500 text-sm" />
                      <span className="text-gray-700 text-sm font-medium">{f.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="https://www.booking.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 text-center bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold rounded-2xl hover:from-sky-400 hover:to-sky-500 transition-all duration-300 shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 hover:scale-[1.02]"
                >
                  Reserve This Room
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
