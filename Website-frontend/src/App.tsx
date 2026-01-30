import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Projects from './components/Projects';
import Team from './components/Team';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';

  if (path === '/team') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
        <Navbar />
        <Team />
        <Footer />
      </div>
    );
  }

  if (path === '/careers' || path === '/career') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
        <Navbar />
        <Careers />
        <Footer />
      </div>
    );
  }

  if (path === '/projects') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
        <Navbar />
        <Projects />
        <Footer />
      </div>
    );
  }

  if (path === '/about') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
        <Navbar />
        <About />
        <Footer />
      </div>
    );
  }

  if (path === '/contact') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
        <Navbar />
        <Contact />
        <Footer />
      </div>
    );
  }

  if (path === '/services') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
        <Navbar />
        <Services />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/40 to-white text-gray-900">
      <Navbar />
      <Hero />
      <About isHomepage={true} />
      <Testimonials />
      <Contact isSection={true} />
      <Footer />
    </div>
  );
}

export default App;
