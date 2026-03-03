import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, Briefcase, Zap, MessageSquare, Megaphone, Phone, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Team from './pages/Team';
import Services from './pages/Services';
import Testimonials from './pages/Testimonials';
import Jobs from './pages/Jobs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const links = [
    { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
    { name: 'Projects', path: '/projects', icon: <Briefcase size={20} /> },
    { name: 'Team', path: '/team', icon: <Users size={20} /> },
    { name: 'Services', path: '/services', icon: <Zap size={20} /> },
    { name: 'Testimonials', path: '/testimonials', icon: <MessageSquare size={20} /> },
    { name: 'Careers', path: '/jobs', icon: <Megaphone size={20} /> },
    { name: 'Contact', path: '/contact', icon: <Phone size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4 flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">BuiliTech CMS</h1>
      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === link.path ? 'bg-purple-600 text-white' : 'hover:bg-gray-800 text-gray-300'
              }`}
          >
            {link.icon}
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition-colors text-white mt-4"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex bg-gray-100 min-h-screen">
                <Sidebar />
                <div className="flex-1 p-8 overflow-y-auto">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/testimonials" element={<Testimonials />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/contact" element={<Contact />} />
                  </Routes>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
