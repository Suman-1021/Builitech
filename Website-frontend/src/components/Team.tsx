import { useState } from 'react';

const Team = () => {
  const [showAll, setShowAll] = useState(false);

  const teamMembers = [
    { id: 1, name: 'Sarah Johnson', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', bio: '20+ years of experience in technology leadership' },
    { id: 2, name: 'Michael Chen', role: 'CTO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', bio: 'Expert in cloud architecture and scalable systems' },
    { id: 3, name: 'Emily Rodriguez', role: 'Lead Designer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop', bio: 'Award-winning UI/UX designer with 10+ years experience' },
    { id: 4, name: 'David Thompson', role: 'Senior Developer', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop', bio: 'Full-stack developer specializing in React and Node.js' },
    { id: 5, name: 'Lisa Wang', role: 'Project Manager', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop', bio: 'PMP certified with expertise in agile methodologies' },
    { id: 6, name: 'James Anderson', role: 'DevOps Engineer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', bio: 'Cloud infrastructure and CI/CD pipeline specialist' },
    { id: 7, name: 'Angela Perez', role: 'Product Owner', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop', bio: 'Drives product vision and customer outcomes' },
    { id: 8, name: 'Robert King', role: 'QA Lead', image: 'https://images.unsplash.com/photo-1545996124-1f3d8f9f1d6a?w=400&h=400&fit=crop', bio: 'Ensures product quality with automated testing' },
    { id: 9, name: 'Nina Patel', role: 'Data Scientist', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop', bio: 'Builds ML models and data pipelines' },
    { id: 10, name: 'Carlos Gomez', role: 'Support Engineer', image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&h=400&fit=crop', bio: 'Customer-facing technical support and onboarding' }
  ];

  const visible = showAll ? teamMembers : teamMembers.slice(0, 8);

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-white via-purple-50/30 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-6 animate-fade-in">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Our Team</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Meet Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500">Experts</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Meet the talented professionals driving innovation and excellence</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visible.map((member) => (
            <div key={member.id} className="bg-white p-3 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-center group">
              <div className="relative w-16 h-16 mx-auto mb-3">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-yellow-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <img src={member.image} alt={member.name} className="relative w-full h-full object-cover rounded-full border-2 border-white shadow-md" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-purple-600 font-medium text-sm mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm mb-3">{member.bio}</p>
              <div className="flex justify-center gap-3">
                <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-purple-600 hover:text-white transition-colors border border-gray-200" aria-label="LinkedIn">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-purple-600 hover:text-white transition-colors border border-gray-200" aria-label="Twitter">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {teamMembers.length > 8 && (
          <div className="mt-8 text-center">
            <button onClick={() => setShowAll((s) => !s)} className="px-6 py-3 bg-white border border-purple-600 text-purple-700 font-semibold rounded-lg hover:bg-purple-600 hover:text-white transition-colors">
              {showAll ? 'Show Less' : 'Show More'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Team;
