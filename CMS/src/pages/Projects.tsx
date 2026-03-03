import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X } from 'lucide-react';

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
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image: '',
        technologies: '',
        gradient: 'from-purple-500 to-pink-500',
        details: '',
        features: '',
        challenges: '',
        results: '',
        duration: '',
        teamSize: ''
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await axios.get('http://localhost:8000/projects');
            setProjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setFormData({
            title: project.title,
            description: project.description,
            image: project.image,
            technologies: project.technologies.join(', '),
            gradient: project.gradient,
            details: project.details,
            features: project.features.join(', '),
            challenges: project.challenges,
            results: project.results,
            duration: project.duration,
            teamSize: project.teamSize
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await axios.delete(`http://localhost:8000/projects/${id}`);
                fetchProjects();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = {
            ...formData,
            technologies: formData.technologies.split(',').map(s => s.trim()),
            features: formData.features.split(',').map(s => s.trim())
        };

        try {
            if (editingProject) {
                await axios.put(`http://localhost:8000/projects/${editingProject.id}`, data);
            } else {
                await axios.post('http://localhost:8000/projects', data);
            }
            setIsModalOpen(false);
            setEditingProject(null);
            setFormData({
                title: '', description: '', image: '', technologies: '', gradient: 'from-purple-500 to-pink-500',
                details: '', features: '', challenges: '', results: '', duration: '', teamSize: ''
            });
            fetchProjects();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
                <button
                    onClick={() => { setIsModalOpen(true); setEditingProject(null); }}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition"
                >
                    <Plus size={20} /> Add Project
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                    <div key={project.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition">
                        <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(project)}
                                    className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition flex justify-center items-center gap-2"
                                >
                                    <Edit size={16} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(project.id)}
                                    className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition flex justify-center items-center gap-2"
                                >
                                    <Trash2 size={16} /> Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                        >
                            <X size={24} />
                        </button>
                        <h2 className="text-2xl font-bold mb-6">{editingProject ? 'Edit Project' : 'Add New Project'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                    <input type="text" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                                    <input type="text" required value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" rows={3}></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                                    <input type="text" required value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Technologies (comma separated)</label>
                                    <input type="text" required value={formData.technologies} onChange={e => setFormData({ ...formData, technologies: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" placeholder="React, Node.js, ..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Team Size</label>
                                    <input type="text" required value={formData.teamSize} onChange={e => setFormData({ ...formData, teamSize: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
                                    <textarea required value={formData.details} onChange={e => setFormData({ ...formData, details: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" rows={4}></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Features (comma separated)</label>
                                    <textarea required value={formData.features} onChange={e => setFormData({ ...formData, features: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" rows={3}></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Challenges</label>
                                    <textarea required value={formData.challenges} onChange={e => setFormData({ ...formData, challenges: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" rows={3}></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Results</label>
                                    <textarea required value={formData.results} onChange={e => setFormData({ ...formData, results: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" rows={3}></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Design Gradient (Tailwind Classes)</label>
                                    <input type="text" required value={formData.gradient} onChange={e => setFormData({ ...formData, gradient: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" placeholder="from-purple-500 to-pink-500" />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition mt-6">
                                {editingProject ? 'Update Project' : 'Create Project'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
