import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompanyMenuOpen, setIsCompanyMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
      setIsCompanyMenuOpen(false);
      return;
    }

    // If the section isn't on the current page (e.g. on /team), navigate
    // to the homepage with a hash so the app will load that section.
    const hash = id ? `#${id}` : '';
    if (window.location.pathname !== '/') {
      window.location.href = `/${hash}`;
    } else if (hash) {
      // fallback: set hash to trigger navigation on same page
      window.location.hash = hash;
    }
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about', url: '/about' },
    { name: 'Services', id: 'services', url: '/services' },
    { name: 'Contact', id: 'contact', url: '/contact' },
  ];

  const companyItems = [
    { name: 'Projects', url: '/projects', id: 'projects' },
    { name: 'Team', url: '/team', id: 'team' },
    { name: 'Careers', url: '/careers', id: 'careers' },
  ];

  // Track active section on scroll using IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const options = { root: null, rootMargin: '0px', threshold: [0.35, 0.6] };

    navItems.forEach((item) => {
      // Skip items that navigate to separate pages
      if (item.url) return;
      
      const el = document.getElementById(item.id);
      if (!el) return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(item.id);
          }
        });
      }, options);
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  // Check pathname and set active section for dedicated pages
  useEffect(() => {
    const pathname = window.location.pathname;
    if (pathname === '/about') {
      setActiveSection('about');
    } else if (pathname === '/services') {
      setActiveSection('services');
    } else if (pathname === '/projects') {
      setActiveSection('projects');
    } else if (pathname === '/team') {
      setActiveSection('team');
    } else if (pathname === '/careers') {
      setActiveSection('careers');
    } else if (pathname === '/contact') {
      setActiveSection('contact');
    }
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-xl shadow-xl border-b border-gray-200/50'
          : 'bg-white/80 backdrop-blur-lg border-b border-transparent'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center group/logo transition-transform duration-300 hover:scale-105"
            >
              <div className="relative">
                <img src="/BuilitechLogo.jpeg" alt="BUILITECH" className="h-10 w-auto object-contain transition-opacity duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-yellow-500/0 group-hover/logo:from-purple-600/10 group-hover/logo:to-yellow-500/10 rounded-lg transition-all duration-300"></div>
              </div>
            </button>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.url) {
                      window.location.href = item.url;
                    } else {
                      scrollToSection(item.id);
                      setActiveSection(item.id);
                    }
                  }}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative group rounded-lg ${
                    activeSection === item.id
                      ? 'text-purple-600 font-semibold bg-purple-50'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50/50'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-purple-600 to-yellow-500 transition-all duration-300 rounded-full ${
                      activeSection === item.id ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                    }`}
                  ></span>
                </button>
              ))}

              {/* Company Dropdown */}
              <div className="relative group">
                <button
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative flex items-center gap-1.5 rounded-lg ${
                    ['projects', 'team', 'careers'].includes(activeSection)
                      ? 'text-purple-600 font-semibold bg-purple-50'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50/50'
                  }`}
                >
                  Company
                  <Icon 
                    icon="mdi:chevron-down" 
                    className={`w-4 h-4 transition-transform duration-300 group-hover:rotate-180 ${
                      ['projects', 'team', 'careers'].includes(activeSection) ? 'rotate-180' : ''
                    }`} 
                  />
                  <span
                    className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-purple-600 to-yellow-500 transition-all duration-300 rounded-full ${
                      ['projects', 'team', 'careers'].includes(activeSection) ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                    }`}
                  ></span>
                </button>
                
                {/* Dropdown Menu - shows on hover */}
                <div className="absolute left-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-200/50 transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible transform group-hover:translate-y-0 translate-y-2">
                  <div className="p-2">
                    {companyItems.map((item) => (
                      item.url ? (
                        <a 
                          key={item.id} 
                          href={item.url} 
                          className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 hover:text-purple-600 rounded-lg transition-all duration-200 flex items-center gap-2 group/item"
                        >
                          <Icon icon="mdi:arrow-right" className="w-4 h-4 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                          <span>{item.name}</span>
                        </a>
                      ) : (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`block w-full text-left px-4 py-2.5 text-sm transition-all duration-200 rounded-lg flex items-center gap-2 ${
                            activeSection === item.id
                              ? 'bg-gradient-to-r from-purple-50 to-purple-100 text-purple-600 font-semibold'
                              : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 hover:text-purple-600'
                          }`}
                        >
                          <Icon icon="mdi:arrow-right" className={`w-4 h-4 transition-all ${activeSection === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1'}`} />
                          <span>{item.name}</span>
                        </button>
                      )
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="relative px-6 py-2.5 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-yellow-500/30 hover:scale-105 transition-all duration-300 overflow-hidden group/cta"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <Icon icon="mdi:arrow-right" className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-600 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative w-10 h-10 flex items-center justify-center text-gray-700 hover:text-purple-600 focus:outline-none rounded-lg hover:bg-purple-50 transition-all duration-300"
            >
              {isMobileMenuOpen ? (
                <Icon icon="mdi:close" className="h-6 w-6" />
              ) : (
                <Icon icon="mdi:menu" className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-t border-gray-200/50 shadow-2xl animate-fade-in">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.url) {
                    window.location.href = item.url;
                  } else {
                    scrollToSection(item.id);
                    setActiveSection(item.id);
                  }
                  setIsMobileMenuOpen(false);
                }}
                className={`block px-4 py-3 text-base font-medium w-full text-left rounded-xl transition-all duration-300 flex items-center gap-3 ${
                  activeSection === item.id 
                    ? 'bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 font-semibold shadow-md' 
                    : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50/50'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Icon 
                  icon={
                    item.id === 'home' ? 'mdi:home' :
                    item.id === 'about' ? 'mdi:information' :
                    item.id === 'services' ? 'mdi:briefcase' :
                    'mdi:email'
                  } 
                  className="w-5 h-5" 
                />
                {item.name}
              </button>
            ))}

            {/* Mobile Company Dropdown */}
            <div>
              <button
                onClick={() => setIsCompanyMenuOpen(!isCompanyMenuOpen)}
                className={`block px-4 py-3 text-base font-medium w-full text-left rounded-xl transition-all duration-300 flex items-center justify-between ${
                  ['projects', 'team', 'careers'].includes(activeSection) 
                    ? 'bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 font-semibold shadow-md' 
                    : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon icon="mdi:office-building" className="w-5 h-5" />
                  Company
                </div>
                <Icon 
                  icon="mdi:chevron-down" 
                  className={`w-5 h-5 transition-transform duration-300 ${isCompanyMenuOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {isCompanyMenuOpen && (
                <div className="pl-4 mt-2 space-y-1 animate-fade-in">
                  {companyItems.map((item) => (
                    item.url ? (
                      <a 
                        key={item.id} 
                        href={item.url} 
                        className="block w-full text-left px-4 py-2.5 text-sm rounded-lg transition-all duration-200 text-gray-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 hover:text-purple-600 flex items-center gap-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon icon="mdi:arrow-right" className="w-4 h-4" />
                        {item.name}
                      </a>
                    ) : (
                      <button
                        key={item.id}
                        onClick={() => {
                          scrollToSection(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`block w-full text-left px-4 py-2.5 text-sm rounded-lg transition-all duration-200 flex items-center gap-2 ${
                          activeSection === item.id
                            ? 'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-700 font-semibold'
                            : 'text-gray-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 hover:text-purple-600'
                        }`}
                      >
                        <Icon icon="mdi:arrow-right" className="w-4 h-4" />
                        {item.name}
                      </button>
                    )
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => {
                scrollToSection('contact');
                setIsMobileMenuOpen(false);
              }}
              className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Get Started
              <Icon icon="mdi:arrow-right" className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
