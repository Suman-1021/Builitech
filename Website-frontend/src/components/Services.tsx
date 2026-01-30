import { useState } from 'react';
import { Icon } from '@iconify/react';

const Services = () => {
  const services = [
    {
      icon: '💻',
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs, from web applications to enterprise systems.',
      color: 'from-purple-500 to-purple-700',
      details: 'Our software development services include full-stack web development, API development, database design, and custom enterprise applications. We use modern technologies like React, Node.js, Python, and cloud platforms to deliver scalable and maintainable solutions.',
      features: [
        'Full-stack web application development',
        'RESTful and GraphQL API design',
        'Microservices architecture',
        'Database design and optimization',
        'Agile development methodology',
        'Code quality and testing',
        'DevOps and CI/CD integration'
      ],
      benefits: [
        'Scalable solutions that grow with your business',
        'Faster time-to-market with agile practices',
        'Reduced operational costs through automation',
        'Improved user experience and engagement',
        'Enhanced security and compliance'
      ],
      useCases: [
        'Enterprise resource planning systems',
        'Customer relationship management platforms',
        'E-commerce and marketplace solutions',
        'Content management systems',
        'Custom business applications'
      ],
      technologies: ['React', 'Node.js', 'Python', 'Java', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes']
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Migrate to the cloud and leverage scalable infrastructure with AWS, Azure, and Google Cloud.',
      color: 'from-blue-500 to-blue-700',
      details: 'We provide comprehensive cloud migration, infrastructure setup, DevOps automation, and cloud-native application development. Our experts help optimize costs, improve security, and ensure high availability of your cloud resources.',
      features: [
        'Cloud migration and modernization',
        'Infrastructure as Code (IaC)',
        'Container orchestration',
        'Serverless architecture',
        'Multi-cloud strategies',
        'Disaster recovery planning',
        'Cost optimization and monitoring'
      ],
      benefits: [
        'Reduced infrastructure costs by up to 40%',
        'Improved scalability and flexibility',
        'Enhanced security and compliance',
        'Faster deployment cycles',
        'Better disaster recovery capabilities'
      ],
      useCases: [
        'Legacy system migration',
        'Cloud-native application development',
        'Hybrid cloud deployments',
        'Data center consolidation',
        'Disaster recovery solutions'
      ],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Terraform', 'Kubernetes', 'Docker', 'Jenkins', 'Ansible']
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android that engage your users.',
      color: 'from-yellow-400 to-yellow-600',
      details: 'From concept to deployment, we create engaging mobile apps using React Native, Flutter, and native iOS/Android development. Our solutions include UI/UX design, backend integration, and app store optimization.',
      features: [
        'Native iOS and Android development',
        'Cross-platform mobile apps',
        'Progressive Web Apps (PWA)',
        'Mobile UI/UX design',
        'Backend API integration',
        'Push notifications',
        'App store optimization'
      ],
      benefits: [
        'Faster development with cross-platform tools',
        'Consistent user experience across devices',
        'Reduced development and maintenance costs',
        'Faster time-to-market',
        'Better user engagement and retention'
      ],
      useCases: [
        'Consumer mobile applications',
        'Enterprise mobile solutions',
        'E-commerce mobile apps',
        'Healthcare and telemedicine apps',
        'FinTech and banking applications'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL', 'Redux', 'App Store Connect']
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces that provide exceptional user experiences.',
      color: 'from-pink-500 to-pink-700',
      details: 'Our design team creates user-centered interfaces with research-driven design processes. We deliver wireframes, prototypes, design systems, and pixel-perfect implementations that enhance user satisfaction and business goals.',
      features: [
        'User research and persona development',
        'Wireframing and prototyping',
        'Design system creation',
        'Responsive design implementation',
        'Accessibility compliance (WCAG)',
        'Usability testing',
        'Design-to-development handoff'
      ],
      benefits: [
        'Increased user satisfaction and engagement',
        'Reduced bounce rates and improved conversions',
        'Enhanced brand perception',
        'Better accessibility and inclusivity',
        'Streamlined development process'
      ],
      useCases: [
        'Website redesign projects',
        'Mobile app UI/UX design',
        'Dashboard and admin panel design',
        'E-commerce platform design',
        'SaaS product interfaces'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle', 'Framer', 'HTML/CSS', 'React']
    },
    {
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Protect your business with comprehensive security solutions and threat management.',
      color: 'from-red-500 to-red-700',
      details: 'We offer vulnerability assessments, penetration testing, security audits, incident response, and compliance consulting. Our security experts implement multi-layered protection to safeguard your digital assets.',
      features: [
        'Security audits and assessments',
        'Penetration testing',
        'Vulnerability management',
        'Incident response planning',
        'Security awareness training',
        'Compliance consulting (GDPR, HIPAA, SOC 2)',
        'Security architecture design'
      ],
      benefits: [
        'Protection against cyber threats',
        'Compliance with industry regulations',
        'Reduced risk of data breaches',
        'Enhanced customer trust',
        'Lower insurance premiums'
      ],
      useCases: [
        'Security posture assessment',
        'Compliance certification',
        'Incident response planning',
        'Security architecture review',
        'Employee security training'
      ],
      technologies: ['OWASP', 'NIST', 'ISO 27001', 'SIEM', 'Firewalls', 'IDS/IPS', 'Encryption', 'MFA']
    },
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Harness the power of AI and ML to automate processes and gain valuable insights.',
      color: 'from-purple-600 to-purple-800',
      details: 'Our AI solutions include machine learning models, natural language processing, computer vision, and predictive analytics. We help businesses automate workflows, improve decision-making, and unlock new opportunities.',
      features: [
        'Machine learning model development',
        'Natural language processing (NLP)',
        'Computer vision solutions',
        'Predictive analytics',
        'Chatbot and virtual assistants',
        'Recommendation systems',
        'AI-powered automation'
      ],
      benefits: [
        'Automated business processes',
        'Improved decision-making with data insights',
        'Enhanced customer experiences',
        'Reduced operational costs',
        'Competitive advantage through innovation'
      ],
      useCases: [
        'Customer service chatbots',
        'Predictive maintenance systems',
        'Fraud detection and prevention',
        'Image and video analysis',
        'Personalized recommendations'
      ],
      technologies: ['TensorFlow', 'PyTorch', 'Python', 'OpenAI', 'Hugging Face', 'AWS SageMaker', 'Azure ML', 'Google AI']
    },
    {
      icon: '📊',
      title: 'Data Analytics',
      description: 'Transform data into actionable insights with advanced analytics and business intelligence.',
      color: 'from-green-500 to-green-700',
      details: 'We provide data warehousing, ETL processes, dashboard development, and advanced analytics. Our team helps you visualize data, identify trends, and make data-driven decisions to drive business growth.',
      features: [
        'Data warehousing and ETL',
        'Business intelligence dashboards',
        'Real-time analytics',
        'Data visualization',
        'Predictive modeling',
        'Data quality management',
        'Custom reporting solutions'
      ],
      benefits: [
        'Data-driven decision making',
        'Improved operational efficiency',
        'Better customer insights',
        'Competitive market analysis',
        'Revenue growth opportunities'
      ],
      useCases: [
        'Business intelligence dashboards',
        'Sales and marketing analytics',
        'Financial reporting and analysis',
        'Customer behavior analysis',
        'Operational performance monitoring'
      ],
      technologies: ['Tableau', 'Power BI', 'Python', 'R', 'SQL', 'Apache Spark', 'Hadoop', 'Snowflake', 'BigQuery']
    },
    {
      icon: '🔄',
      title: 'Digital Transformation',
      description: 'Modernize your business processes and operations with cutting-edge technology solutions.',
      color: 'from-yellow-500 to-yellow-700',
      details: 'We guide organizations through digital transformation journeys, implementing automation, cloud adoption, and modern tech stacks. Our consultants work with you to optimize processes and embrace digital innovation.',
      features: [
        'Digital strategy consulting',
        'Process automation and optimization',
        'Legacy system modernization',
        'Change management',
        'Technology roadmap development',
        'Digital culture transformation',
        'Innovation lab setup'
      ],
      benefits: [
        'Increased operational efficiency',
        'Improved customer experience',
        'Enhanced competitive positioning',
        'Reduced operational costs',
        'Future-ready business model'
      ],
      useCases: [
        'Legacy system modernization',
        'Process automation initiatives',
        'Digital customer experience transformation',
        'Workforce digitalization',
        'Innovation and R&D programs'
      ],
      technologies: ['Cloud Platforms', 'RPA', 'Low-code/No-code', 'API Integration', 'Microservices', 'Agile/DevOps']
    },
  ];

  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white via-purple-50/40 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 animate-fade-in">
        <div className="text-center mb-16">
          {/* <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Our Services</span> */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            What We{' '}
            <span className="text-[#4B2E83]">
              Offer
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive IT solutions to help your business thrive in the digital landscape
          </p>
        </div>

        {/* Services Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={`${service.title}-${index}`}
                className="bg-white p-6 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group relative"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-xl`}></div>
                
                <div
                  className={`relative w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors relative z-10">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3 relative z-10">
                  {service.description}
                </p>
                <div className="mt-4 relative z-10">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-semibold rounded-lg hover:from-purple-700 hover:to-purple-800 hover:shadow-lg hover:scale-105 transition-all duration-300 group/btn"
                  >
                    <span>Learn More</span>
                    <Icon icon="mdi:arrow-right" className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Details Modal */}
        {selectedService && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto"
            onClick={() => setSelectedService(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border border-gray-100 transform transition-all duration-300 ease-out animate-scale-in my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Section with Gradient */}
              <div className={`relative bg-gradient-to-br ${selectedService.color} p-8 md:p-10 text-white`}>
                <div className="absolute top-6 right-6">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg"
                  >
                    <Icon icon="mdi:close" className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-5xl shadow-xl">
                    {selectedService.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                      {selectedService.title}
                    </h2>
                    <p className="text-white/90 text-lg leading-relaxed">
                      {selectedService.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-8">
                {/* Overview */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon icon="mdi:information" className="w-6 h-6 text-purple-600" />
                    Overview
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {selectedService.details}
                  </p>
                </div>

                {/* Key Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon icon="mdi:star-circle" className="w-6 h-6 text-purple-600" />
                    Key Features
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedService.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-gradient-to-r from-gray-50 to-purple-50/30 rounded-xl border border-gray-100 hover:border-purple-200 transition-colors"
                      >
                        <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-700 leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits and Use Cases Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Icon icon="mdi:chart-line" className="w-5 h-5 text-green-600" />
                      Key Benefits
                    </h3>
                    <ul className="space-y-2">
                      {selectedService.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <Icon icon="mdi:check" className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Icon icon="mdi:lightbulb-on" className="w-5 h-5 text-blue-600" />
                      Use Cases
                    </h3>
                    <ul className="space-y-2">
                      {selectedService.useCases.map((useCase, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <Icon icon="mdi:circle-small" className="w-4 h-4 text-blue-600 flex-shrink-0 mt-1" />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon icon="mdi:code-tags" className="w-6 h-6 text-purple-600" />
                    Technologies & Tools
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedService.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 text-purple-700 text-sm rounded-lg font-semibold shadow-sm hover:shadow-md transition-shadow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      window.location.href = '/contact';
                    }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon icon="mdi:email" className="w-5 h-5" />
                    Get In Touch
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon icon="mdi:close" className="w-5 h-5" />
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
