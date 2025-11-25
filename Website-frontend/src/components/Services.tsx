const Services = () => {
  const services = [
    {
      icon: '💻',
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs, from web applications to enterprise systems.',
      color: 'from-purple-500 to-purple-700',
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Migrate to the cloud and leverage scalable infrastructure with AWS, Azure, and Google Cloud.',
      color: 'from-blue-500 to-blue-700',
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android that engage your users.',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces that provide exceptional user experiences.',
      color: 'from-pink-500 to-pink-700',
    },
    {
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Protect your business with comprehensive security solutions and threat management.',
      color: 'from-red-500 to-red-700',
    },
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Harness the power of AI and ML to automate processes and gain valuable insights.',
      color: 'from-purple-600 to-purple-800',
    },
    {
      icon: '📊',
      title: 'Data Analytics',
      description: 'Transform data into actionable insights with advanced analytics and business intelligence.',
      color: 'from-green-500 to-green-700',
    },
    {
      icon: '🔄',
      title: 'Digital Transformation',
      description: 'Modernize your business processes and operations with cutting-edge technology solutions.',
      color: 'from-yellow-500 to-yellow-700',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-800">Offer</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive IT solutions to help your business thrive in the digital landscape
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
              <div className="mt-4">
                <span className="text-purple-600 font-semibold text-sm hover:text-purple-800 cursor-pointer">
                  Learn More →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
