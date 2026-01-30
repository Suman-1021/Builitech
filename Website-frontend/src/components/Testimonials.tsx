import { useState, useEffect } from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "John Doe",
      position: "CEO, TechCorp",
      content: "BuiliTech transformed our digital infrastructure. Their innovative solutions helped us scale efficiently and securely.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Jane Smith",
      position: "CTO, InnovateLabs",
      content: "The team's expertise in cloud solutions and software development is unmatched. Highly recommend their services.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Mike Johnson",
      position: "Founder, StartupXYZ",
      content: "From concept to deployment, BuiliTech delivered exceptional results. Their attention to detail is impressive.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section
      id="testimonials"
      className="relative py-20 bg-gradient-to-b from-purple-50/40 to-white overflow-hidden"
    >
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 -right-32 w-64 h-64 bg-purple-200/30 blur-3xl rounded-full animate-float-slow" />
        <div className="absolute bottom-20 -left-32 w-64 h-64 bg-yellow-200/30 blur-3xl rounded-full animate-float-slow" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our{' '}
            <span className="text-[#4B2E83]">
              Clients Say
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 rounded-full bg-white hover:bg-purple-50 shadow-lg hover:shadow-xl text-purple-600 hover:text-purple-800 transition-all duration-300 z-10 group"
            aria-label="Previous testimonial"
          >
            <svg className="w-6 h-6 mx-auto group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-purple-200 animate-fade-in">
            <div className="text-center">
              <div className="mb-6">
                <div className="relative inline-block">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full mx-auto mb-4 object-cover ring-4 ring-purple-100 hover:ring-purple-200 transition-all duration-300"
                  />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
                    ★
                  </div>
                </div>
                <div className="text-4xl text-purple-300 mb-4 animate-bounce">"</div>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 transition-all duration-500">
                  {testimonials[currentIndex].content}
                </p>
                <div className="animate-fade-in">
                  <h4 className="font-semibold text-gray-900">{testimonials[currentIndex].name}</h4>
                  <p className="text-purple-600 text-sm">{testimonials[currentIndex].position}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 rounded-full bg-white hover:bg-purple-50 shadow-lg hover:shadow-xl text-purple-600 hover:text-purple-800 transition-all duration-300 z-10 group"
            aria-label="Next testimonial"
          >
            <svg className="w-6 h-6 mx-auto group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="flex justify-center mt-6 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-purple-600 to-yellow-500 shadow-lg'
                    : 'bg-gray-300 hover:bg-purple-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;