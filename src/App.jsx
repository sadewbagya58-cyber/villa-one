import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Rooms from './components/Rooms';
import Gallery from './components/Gallery';
import Social from './components/Social';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="w-full flex flex-col items-center overflow-x-hidden bg-white">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Rooms />
      <Gallery />
      <Social />
      <Footer />
    </main>
  );
}
