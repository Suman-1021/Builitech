import { useState, useEffect } from 'react';
import axios from 'axios';
import { Icon } from '@iconify/react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  gradient: string;
  details: string;
  features: string[];
  challenges: string;
  results: string;
  duration: string;
  teamSize: string;
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:8000/projects');
        setProjects(res.data);
      } catch (err) { console.error('Error fetching projects:', err); }
    };
    fetchProjects();
  }, []);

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
