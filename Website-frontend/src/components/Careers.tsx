const Careers = () => {
  const jobListings = [
    {
      id: 1,
      title: 'Senior Full-Stack Developer',
      department: 'Engineering',
      location: 'Remote / San Francisco',
      type: 'Full-time',
      description: 'We are looking for an experienced full-stack developer to join our engineering team.',
      requirements: ['5+ years of experience', 'React, Node.js, TypeScript', 'Cloud experience'],
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'New York / Remote',
      type: 'Full-time',
      description: 'Join our design team to create beautiful and intuitive user experiences.',
      requirements: ['3+ years of experience', 'Figma, Adobe XD', 'Portfolio required'],
    },
    {
      id: 3,
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Austin / Remote',
      type: 'Full-time',
      description: 'Help us build and maintain scalable infrastructure and CI/CD pipelines.',
      requirements: ['4+ years of experience', 'AWS, Docker, Kubernetes', 'CI/CD expertise'],
    }
  ];

  return (
    <section id="careers" className="py-20 bg-gradient-to-b from-white via-purple-50/30 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 animate-fade-in">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Careers</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Join Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500">
              Team
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore exciting career opportunities and be part of our innovative team
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {jobListings.map((job) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-xl border border-gray-100 hover:border-yellow-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                      {job.department}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                      {job.location}
                    </span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full font-medium">
                      {job.type}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{job.description}</p>
              <div className="mb-4">
                <p className="text-gray-900 font-semibold mb-2 text-sm">Requirements:</p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  {job.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
              <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold py-3 px-4 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Don't see a position that matches your skills? We're always looking for talented individuals.
          </p>
          <button className="px-6 py-3 border-2 border-purple-600 text-purple-700 font-semibold rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-300">
            View All Openings
          </button>
        </div>
      </div>
    </section>
  );
};

export default Careers;
