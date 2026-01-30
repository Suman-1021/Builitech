import { useState } from 'react';
import { Icon } from '@iconify/react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management and payment integration.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      gradient: 'from-purple-500 to-purple-700',
      details: 'A comprehensive e-commerce platform that revolutionized online shopping with advanced features including real-time inventory tracking, secure payment processing, personalized recommendations, and seamless checkout experience.',
      features: [
        'Real-time inventory management system',
        'Secure payment gateway integration with Stripe',
        'Advanced search and filtering capabilities',
        'User authentication and profile management',
        'Order tracking and history',
        'Admin dashboard for product management',
        'Responsive design for all devices'
      ],
      challenges: 'The main challenge was handling high traffic during peak shopping seasons while maintaining real-time inventory accuracy across multiple warehouses.',
      results: 'Increased sales by 45%, reduced cart abandonment by 30%, and improved customer satisfaction scores by 4.2/5.',
      duration: '6 months',
      teamSize: '8 members'
    },
    {
      id: 2,
      title: 'Healthcare Management System',
      description: 'Comprehensive healthcare platform for patient management and telemedicine services.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'AWS'],
      gradient: 'from-blue-500 to-blue-700',
      details: 'A HIPAA-compliant healthcare management system that streamlines patient care, appointment scheduling, medical records management, and telemedicine consultations.',
      features: [
        'Electronic Health Records (EHR) system',
        'Telemedicine video consultation platform',
        'Appointment scheduling and reminders',
        'Prescription management and e-prescriptions',
        'Billing and insurance claim processing',
        'Patient portal with secure access',
        'Analytics dashboard for healthcare providers'
      ],
      challenges: 'Ensuring HIPAA compliance while providing a seamless user experience and integrating with multiple third-party medical devices and systems.',
      results: 'Reduced appointment no-shows by 25%, improved patient satisfaction by 40%, and decreased administrative workload by 35%.',
      duration: '8 months',
      teamSize: '12 members'
    },
    {
      id: 3,
      title: 'FinTech Mobile App',
      description: 'Mobile banking application with biometric authentication and real-time transactions.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
      technologies: ['React Native', 'Node.js', 'Firebase', 'Blockchain'],
      gradient: 'from-yellow-400 to-yellow-600',
      details: 'A cutting-edge mobile banking application featuring biometric security, real-time transactions, cryptocurrency support, and AI-powered financial insights.',
      features: [
        'Biometric authentication (Face ID, Touch ID)',
        'Real-time transaction processing',
        'Cryptocurrency wallet integration',
        'AI-powered spending analytics',
        'Bill payment and money transfer',
        'Investment portfolio tracking',
        'Push notifications for transactions'
      ],
      challenges: 'Implementing robust security measures while maintaining fast transaction speeds and ensuring regulatory compliance across multiple jurisdictions.',
      results: 'Achieved 99.9% uptime, processed over 1M transactions, and received 4.8/5 app store rating with 500K+ downloads.',
      duration: '10 months',
      teamSize: '10 members'
    },
    {
      id: 4,
      title: 'IoT Dashboard',
      description: 'Real-time monitoring dashboard for IoT devices with analytics and alerting system.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
      technologies: ['Angular', 'Python', 'InfluxDB', 'Docker'],
      gradient: 'from-green-500 to-green-700',
      details: 'An advanced IoT monitoring platform that provides real-time device tracking, data visualization, predictive analytics, and automated alerting for industrial IoT deployments.',
      features: [
        'Real-time device monitoring and status',
        'Customizable data visualization dashboards',
        'Predictive maintenance alerts',
        'Historical data analysis and reporting',
        'Multi-device management interface',
        'Automated alerting system',
        'Scalable cloud infrastructure'
      ],
      challenges: 'Handling massive data streams from thousands of IoT devices while maintaining real-time performance and ensuring data accuracy.',
      results: 'Reduced device downtime by 60%, improved operational efficiency by 45%, and enabled predictive maintenance saving 30% on maintenance costs.',
      duration: '7 months',
      teamSize: '9 members'
    },
    {
      id: 5,
      title: 'Learning Management System',
      description: 'Educational platform with video streaming, quizzes, and progress tracking.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      technologies: ['React', 'Django', 'PostgreSQL', 'Redis'],
      gradient: 'from-purple-600 to-purple-800',
      details: 'A comprehensive learning management system designed for educational institutions, featuring video streaming, interactive assessments, progress tracking, and collaborative learning tools.',
      features: [
        'HD video streaming with adaptive bitrate',
        'Interactive quizzes and assignments',
        'Real-time progress tracking',
        'Discussion forums and chat',
        'Certificate generation',
        'Gamification elements',
        'Mobile app for on-the-go learning'
      ],
      challenges: 'Delivering high-quality video content to thousands of concurrent users while maintaining low latency and ensuring accessibility compliance.',
      results: 'Served 50K+ students, achieved 95% course completion rate, and improved student engagement by 55%.',
      duration: '9 months',
      teamSize: '11 members'
    },
    {
      id: 6,
      title: 'Supply Chain Management',
      description: 'Enterprise solution for supply chain optimization and logistics management.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
      technologies: ['Next.js', 'Java', 'MySQL', 'Kubernetes'],
      gradient: 'from-yellow-500 to-yellow-700',
      details: 'An enterprise-grade supply chain management system that optimizes logistics, inventory, and distribution networks with AI-powered demand forecasting and route optimization.',
      features: [
        'End-to-end supply chain visibility',
        'AI-powered demand forecasting',
        'Route optimization algorithms',
        'Inventory management across warehouses',
        'Supplier relationship management',
        'Real-time shipment tracking',
        'Advanced analytics and reporting'
      ],
      challenges: 'Integrating with multiple ERP systems, handling complex logistics calculations, and ensuring real-time synchronization across global supply chains.',
      results: 'Reduced inventory costs by 35%, improved delivery times by 28%, and increased supply chain efficiency by 42%.',
      duration: '12 months',
      teamSize: '15 members'
    },
  ];

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white via-purple-50/40 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 animate-fade-in">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500">
              Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise through successful projects and innovative solutions
          </p>
        </div>

        {/* Projects Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group relative"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>
                
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-all duration-300" />
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1.5 bg-gradient-to-r ${project.gradient} text-white text-xs font-bold rounded-full shadow-xl backdrop-blur-sm`}
                    >
                      #{project.id}
                    </span>
                  </div>
                </div>

                <div className="p-6 relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2.5 py-1 bg-gradient-to-r from-gray-50 to-purple-50 border border-gray-200 text-gray-700 text-xs rounded-md font-medium hover:border-purple-300 hover:from-purple-50 hover:to-purple-100 transition-all"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-semibold rounded-lg hover:from-purple-700 hover:to-purple-800 hover:shadow-lg hover:scale-105 transition-all duration-300 group/btn"
                  >
                    <span>View Details</span>
                    <Icon icon="mdi:arrow-right" className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Details Modal */}
        {selectedProject && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border border-gray-100 transform transition-all duration-300 ease-out animate-scale-in my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Hero Image Section */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-6 right-6">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg"
                  >
                    <Icon icon="mdi:close" className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span
                    className={`inline-block px-4 py-2 bg-gradient-to-r ${selectedProject.gradient} text-white text-sm font-semibold rounded-full shadow-lg`}
                  >
                    Project #{selectedProject.id}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 drop-shadow-lg">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-8">
                {/* Project Overview */}
                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Icon icon="mdi:clock-outline" className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold">Duration:</span>
                      <span>{selectedProject.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon icon="mdi:account-group" className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold">Team:</span>
                      <span>{selectedProject.teamSize}</span>
                    </div>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {selectedProject.details}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon icon="mdi:code-tags" className="w-6 h-6 text-purple-600" />
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 text-purple-700 text-sm rounded-lg font-semibold shadow-sm hover:shadow-md transition-shadow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon icon="mdi:star-circle" className="w-6 h-6 text-purple-600" />
                    Key Features
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, index) => (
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

                {/* Challenges & Results */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Icon icon="mdi:alert-circle" className="w-5 h-5 text-orange-600" />
                      Challenges
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{selectedProject.challenges}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Icon icon="mdi:chart-line" className="w-5 h-5 text-green-600" />
                      Results
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{selectedProject.results}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      window.location.href = '/contact';
                    }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon icon="mdi:email" className="w-5 h-5" />
                    Get In Touch
                  </button>
                  <button
                    onClick={() => setSelectedProject(null)}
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

export default Projects;
