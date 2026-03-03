import { useEffect, useRef, useState } from 'react'
import CountUp from './CountUp'

interface AboutProps {
  isHomepage?: boolean;
}

const About = ({ isHomepage = false }: AboutProps) => {
  const ref = useRef<HTMLElement | null>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true)
            obs.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [])

  if (!isHomepage) {
    // Expanded layout for /aboutus page, inspired by LF Technology's structured sections
    return (
      <div className="bg-gradient-to-b from-purple-50/50 to-white min-h-screen pb-32">
        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

        {/* Story Section */}
        <section ref={ref} onClick={() => setStarted(true)} className="py-24 bg-gradient-to-b from-purple-50/20 to-white animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Our Story</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-12"></div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-purple-50 via-white to-yellow-50 p-8 rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-left">
                <div className="space-y-4">
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Founded with a vision to transform businesses through innovative technology, BuiliTech has grown into a trusted partner for companies seeking digital excellence. We combine cutting-edge technology with strategic thinking to deliver solutions that drive real business results.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Our team of experienced developers, designers, and consultants work collaboratively to create custom solutions tailored to your unique business needs. We pride ourselves on our commitment to quality, innovation, and client success.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-yellow-50 p-6 rounded-2xl border border-purple-100 animate-slide-in-right">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <CountUp end={10} suffix="+" started={started} className="text-4xl font-bold text-purple-600 mb-1" />
                    <div className="text-gray-600 font-medium text-sm">Years Experience</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <CountUp end={500} suffix="+" started={started} className="text-4xl font-bold text-yellow-500 mb-1" />
                    <div className="text-gray-600 font-medium text-sm">Projects Completed</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <CountUp end={200} suffix="+" started={started} className="text-4xl font-bold text-purple-600 mb-1" />
                    <div className="text-gray-600 font-medium text-sm">Happy Clients</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <CountUp end={50} suffix="+" started={started} className="text-4xl font-bold text-yellow-500 mb-1" />
                    <div className="text-gray-600 font-medium text-sm">Team Members</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

        {/* Mission Section */}
        <section className="py-24 bg-white animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Your Success is Our Mission</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-12"></div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <p className="text-xl text-gray-600 leading-relaxed">
                  At BuiliTech, we combine talented people with an unwavering commitment to the success of our customers. We are fanatics of how to design, build, and validate new ideas in better ways. We use those learnings to help our customers innovate faster and teams perform better. More than 90% of our business comes through referrals because we've proven time and again that we don't let customers down.
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-2xl blur opacity-20"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                  alt="Team collaboration"
                  className="relative w-full h-80 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

        {/* Values Section */}
        <section className="py-24 bg-gradient-to-b from-purple-50/20 to-white animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Our Values</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-12"></div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation</h3>
                <p className="text-gray-600 mb-4">Pushing boundaries with cutting-edge solutions that redefine industry standards.</p>
                <p className="text-gray-600 text-sm">We constantly explore emerging technologies and methodologies to deliver forward-thinking solutions that keep our clients ahead of the curve.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Collaboration</h3>
                <p className="text-gray-600 mb-4">Working together to achieve excellence through shared knowledge and teamwork.</p>
                <p className="text-gray-600 text-sm">Our diverse team brings together unique perspectives, fostering an environment where ideas flourish and collective success is celebrated.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
                <p className="text-gray-600 mb-4">Delivering quality in everything we do, from code to customer service.</p>
                <p className="text-gray-600 text-sm">We maintain the highest standards in our work, ensuring that every project not only meets but exceeds expectations through rigorous quality assurance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

        {/* Mission & Vision */}
        <section className="py-24 bg-white animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Our Mission & Vision</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-12"></div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  To be the leading IT solutions provider, recognized for our innovation, excellence, and commitment to transforming businesses through technology.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>

        {/* Leadership Team */}
        <section className="py-24 bg-gradient-to-b from-purple-50/20 to-white animate-fade-in">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Leadership Team</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-4"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Meet the visionary leaders driving BuiliTech's innovation and excellence.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" alt="Sarah Johnson" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Sarah Johnson</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">CEO & Founder</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  20+ years of experience in technology leadership, driving innovation and strategic growth across multiple industries.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" alt="Michael Chen" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Michael Chen</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">CTO</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Expert in cloud architecture and scalable systems, leading our technical innovation and product development.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" alt="Emily Rodriguez" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Emily Rodriguez</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">Chief Design Officer</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Award-winning UI/UX designer with 15+ years experience, shaping user experiences that drive business success.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" alt="David Thompson" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">David Thompson</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">VP of Engineering</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Full-stack development expert specializing in modern web technologies and leading our engineering excellence.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop" alt="Lisa Wang" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Lisa Wang</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">VP of Operations</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  PMP certified with expertise in agile methodologies, ensuring smooth project delivery and client satisfaction.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" alt="James Anderson" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">James Anderson</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">Chief Security Officer</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Cybersecurity expert with 18+ years experience, safeguarding our clients' digital assets and data integrity.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop" alt="Angela Perez" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Angela Perez</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">VP of Product</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Product strategist driving vision and customer outcomes, with a focus on user-centered innovation.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src="https://images.unsplash.com/photo-1545996124-1f3d8f9f1d6a?w=400&h=400&fit=crop" alt="Robert King" className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Robert King</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">VP of Quality Assurance</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Quality assurance leader ensuring product excellence through comprehensive testing and validation processes.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <a href="/team" className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-yellow-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                Know the Team
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Original homepage layout
  return (
    <section id="about" ref={ref} onClick={() => setStarted(true)} className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 animate-fade-in">
        <div className="text-center mb-12">
          <h2 className="font-bold text-gray-900 mt-4 mb-4 text-3xl md:text-4xl">
            We Are{' '}
            <span className="text-[#4B2E83]">
              BuiliTech
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            A forward-thinking IT company dedicated to delivering exceptional technology solutions
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <div className="bg-gradient-to-br from-purple-50 via-white to-yellow-50 p-8 rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-left">
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 relative">
                Our Story
                <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full"></div>
              </h3>
              <div className="space-y-4">
                <p className="text-gray-600 text-base leading-relaxed transform hover:translate-x-1 transition-transform duration-300 hover:text-gray-700">
                  Founded with a vision to transform businesses through innovative technology, BuiliTech has
                  grown into a trusted partner for companies seeking digital excellence. We combine cutting-edge
                  technology with strategic thinking to deliver solutions that drive real business results.
                </p>
                <p className="text-gray-600 text-base leading-relaxed transform hover:translate-x-1 transition-transform duration-300 hover:text-gray-700">
                  Our team of experienced developers, designers, and consultants work collaboratively to create
                  custom solutions tailored to your unique business needs. We pride ourselves on our commitment
                  to quality, innovation, and client success.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-yellow-50 p-6 rounded-2xl border border-purple-100 animate-slide-in-right">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CountUp end={10} suffix="+" started={started} className="text-3xl md:text-4xl font-bold text-purple-600 mb-1" />
                <div className="text-gray-600 font-medium text-sm">Years Experience</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CountUp end={500} suffix="+" started={started} className="text-3xl md:text-4xl font-bold text-yellow-500 mb-1" />
                <div className="text-gray-600 font-medium text-sm">Projects Completed</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CountUp end={200} suffix="+" started={started} className="text-3xl md:text-4xl font-bold text-purple-600 mb-1" />
                <div className="text-gray-600 font-medium text-sm">Happy Clients</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CountUp end={50} suffix="+" started={started} className="text-3xl md:text-4xl font-bold text-yellow-500 mb-1" />
                <div className="text-gray-600 font-medium text-sm">Team Members</div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              To empower businesses with innovative technology solutions that drive growth, efficiency, and
              competitive advantage in the digital age.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              To be the leading IT solutions provider, recognized for our innovation, excellence, and
              commitment to transforming businesses through technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;



