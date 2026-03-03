import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X } from 'lucide-react';

interface Service {
    id: number;
    icon: string;
    title: string;
    description: string;
    color: string;
    details: string;
    features: string[];
    benefits: string[];
    useCases: string[];
    technologies: string[];
}

const Services = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [formData, setFormData] = useState({
        icon: '',
        title: '',
        description: '',
        color: 'from-purple-500 to-pink-500',
        details: '',
        features: '',
        benefits: '',
        useCases: '',
        technologies: ''
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const res = await axios.get('http://localhost:8000/services');
            setServices(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (service: Service) => {
        setEditingService(service);
        setFormData({
            icon: service.icon,
            title: service.title,
            description: service.description,
            color: service.color,
            details: service.details,
            features: service.features.join(', '),
            benefits: service.benefits.join(', '),
            useCases: service.useCases.join(', '),
            technologies: service.technologies.join(', ')
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Delete service?')) {
            await axios.delete(`http://localhost:8000/services/${id}`);
            fetchServices();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = {
            ...formData,
            features: formData.features.split(',').map(s => s.trim()),
            benefits: formData.benefits.split(',').map(s => s.trim()),
            useCases: formData.useCases.split(',').map(s => s.trim()),
            technologies: formData.technologies.split(',').map(s => s.trim())
        };

        try {
            if (editingService) {
                await axios.put(`http://localhost:8000/services/${editingService.id}`, data);
            } else {
                await axios.post('http://localhost:8000/services', data);
            }
            setIsModalOpen(false);
            setEditingService(null);
            setFormData({ icon: '', title: '', description: '', color: '', details: '', features: '', benefits: '', useCases: '', technologies: '' });
            fetchServices();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Services</h1>
                <button
                    onClick={() => { setIsModalOpen(true); setEditingService(null); }}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition"
                >
                    <Plus size={20} /> Add Service
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map(service => (
                    <div key={service.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl text-white mb-4`}>
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(service)} className="flex-1 bg-blue-50 text-blue-600 py-1 rounded hover:bg-blue-100 flex justify-center"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(service.id)} className="flex-1 bg-red-50 text-red-600 py-1 rounded hover:bg-red-100 flex justify-center"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-500"><X size={24} /></button>
                        <h2 className="text-2xl font-bold mb-6">{editingService ? 'Edit Service' : 'Add Service'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Title" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" />
                                <input type="text" placeholder="Icon (Emoji)" required value={formData.icon} onChange={e => setFormData({ ...formData, icon: e.target.value })} className="w-full p-2 border rounded" />
                                <div className="md:col-span-2">
                                    <textarea placeholder="Description" required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full p-2 border rounded" rows={2}></textarea>
                                </div>
                                <div className="md:col-span-2">
                                    <textarea placeholder="Details" required value={formData.details} onChange={e => setFormData({ ...formData, details: e.target.value })} className="w-full p-2 border rounded" rows={3}></textarea>
                                </div>
                                <input type="text" placeholder="Gradient (e.g. from-blue-500 to-blue-700)" required value={formData.color} onChange={e => setFormData({ ...formData, color: e.target.value })} className="w-full p-2 border rounded" />
                                <input type="text" placeholder="Features (comma separated)" required value={formData.features} onChange={e => setFormData({ ...formData, features: e.target.value })} className="w-full p-2 border rounded" />
                                <input type="text" placeholder="Benefits (comma separated)" required value={formData.benefits} onChange={e => setFormData({ ...formData, benefits: e.target.value })} className="w-full p-2 border rounded" />
                                <input type="text" placeholder="Use Cases (comma separated)" required value={formData.useCases} onChange={e => setFormData({ ...formData, useCases: e.target.value })} className="w-full p-2 border rounded" />
                                <input type="text" placeholder="Technologies (comma separated)" required value={formData.technologies} onChange={e => setFormData({ ...formData, technologies: e.target.value })} className="w-full p-2 border rounded" />
                            </div>
                            <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded font-bold hover:bg-purple-700 mt-4">{editingService ? 'Update' : 'Create'}</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Services;
