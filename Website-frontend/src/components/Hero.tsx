import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-purple-50 to-yellow-50 overflow-hidden"
    >

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-purple-300/50 blur-3xl rounded-full animate-float-slow" />
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-yellow-200/40 blur-3xl rounded-full animate-float-slow" />
        <div className="absolute inset-0 opacity-25 bg-hero-grid mix-blend-overlay" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left animate-fade-in">

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Building Tomorrow's
              <span className="block text-[#4B2E83]">
                Technology Today
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Leading IT solutions and services company specializing in innovative software development,
              cloud solutions, and digital transformation for modern businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <button
                onClick={() => {
                  window.location.pathname = '/services';
                }}
                className="px-8 py-4 border-2 border-purple-600 text-purple-700 font-bold rounded-lg bg-white hover:bg-purple-600 hover:border-purple-600 hover:text-white transition-all duration-300"
              >
                Our Services
              </button>
            </div>

          </div>
          <div className="relative self-center animate-fade-in">
            <div className="relative z-10">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-200/80 to-yellow-200/80 rounded-3xl transform rotate-6 opacity-60" />
              <div className="relative bg-white p-4 sm:p-6 rounded-3xl shadow-2xl border border-purple-100">
                <img src="/HeroImage.jpg" alt="Hero Illustration" className="w-full h-auto rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
