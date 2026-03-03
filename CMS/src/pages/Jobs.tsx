import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X } from 'lucide-react';

interface Job {
    id: number;
    title: string;
    department: string;
    location: string;
    type: string;
    description: string;
    requirements: string[];
}

const Jobs = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState<Job | null>(null);
    const [formData, setFormData] = useState({ title: '', department: '', location: '', type: '', description: '', requirements: '' });

    useEffect(() => { fetchJobs(); }, []);

    const fetchJobs = async () => {
        try {
            const res = await axios.get('http://localhost:8000/jobs');
            setJobs(res.data);
        } catch (err) { console.error(err); }
    };

    const handleEdit = (j: Job) => {
        setEditing(j);
        setFormData({ title: j.title, department: j.department, location: j.location, type: j.type, description: j.description, requirements: j.requirements.join(', ') });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Delete?')) {
            await axios.delete(`http://localhost:8000/jobs/${id}`);
            fetchJobs();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = { ...formData, requirements: formData.requirements.split(',').map(s => s.trim()) };
        try {
            if (editing) await axios.put(`http://localhost:8000/jobs/${editing.id}`, data);
            else await axios.post('http://localhost:8000/jobs', data);
            setIsModalOpen(false);
            setEditing(null);
            setFormData({ title: '', department: '', location: '', type: '', description: '', requirements: '' });
            fetchJobs();
        } catch (err) { console.error(err); }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Careers</h1>
                <button onClick={() => { setIsModalOpen(true); setEditing(null); }} className="bg-purple-600 text-white px-4 py-2 rounded-lg flex gap-2"><Plus size={20} /> Add Job</button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {jobs.map(j => (
                    <div key={j.id} className="border p-6 rounded-xl hover:shadow-lg transition bg-white">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold">{j.title}</h3>
                            <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">{j.type}</span>
                        </div>
                        <div className="flex gap-4 mb-4 text-sm text-gray-500">
                            <span>{j.department}</span>
                            <span>•</span>
                            <span>{j.location}</span>
                        </div>
                        <p className="text-gray-600 mb-4 line-clamp-2">{j.description}</p>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(j)} className="flex-1 bg-blue-50 text-blue-600 py-1 rounded flex justify-center"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(j.id)} className="flex-1 bg-red-50 text-red-600 py-1 rounded flex justify-center"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 relative">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4"><X size={24} /></button>
                        <h2 className="text-2xl font-bold mb-4">{editing ? 'Edit' : 'Add'} Job</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input className="w-full p-2 border rounded" placeholder="Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                            <div className="grid grid-cols-2 gap-4">
                                <input className="w-full p-2 border rounded" placeholder="Department" value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} required />
                                <input className="w-full p-2 border rounded" placeholder="Location" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
                            </div>
                            <input className="w-full p-2 border rounded" placeholder="Type (Full-time, etc)" value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} required />
                            <textarea className="w-full p-2 border rounded" placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required rows={3} />
                            <textarea className="w-full p-2 border rounded" placeholder="Requirements (comma separated)" value={formData.requirements} onChange={e => setFormData({ ...formData, requirements: e.target.value })} required rows={3} />
                            <button className="w-full bg-purple-600 text-white py-2 rounded font-bold hover:bg-purple-700">Save</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Jobs;
