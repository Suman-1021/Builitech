import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X } from 'lucide-react';

interface Testimonial {
    id: number;
    name: string;
    position: string;
    content: string;
    avatar: string;
}

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState<Testimonial | null>(null);
    const [formData, setFormData] = useState({ name: '', position: '', content: '', avatar: '' });

    useEffect(() => { fetchTestimonials(); }, []);

    const fetchTestimonials = async () => {
        try {
            const res = await axios.get('http://localhost:8000/testimonials');
            setTestimonials(res.data);
        } catch (err) { console.error(err); }
    };

    const handleEdit = (t: Testimonial) => {
        setEditing(t);
        setFormData({ name: t.name, position: t.position, content: t.content, avatar: t.avatar });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Delete?')) {
            await axios.delete(`http://localhost:8000/testimonials/${id}`);
            fetchTestimonials();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editing) await axios.put(`http://localhost:8000/testimonials/${editing.id}`, formData);
            else await axios.post('http://localhost:8000/testimonials', formData);
            setIsModalOpen(false);
            setEditing(null);
            setFormData({ name: '', position: '', content: '', avatar: '' });
            fetchTestimonials();
        } catch (err) { console.error(err); }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Testimonials</h1>
                <button onClick={() => { setIsModalOpen(true); setEditing(null); }} className="bg-purple-600 text-white px-4 py-2 rounded-lg flex gap-2"><Plus size={20} /> Add</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map(t => (
                    <div key={t.id} className="border p-6 rounded-xl hover:shadow-lg transition bg-gray-50">
                        <div className="flex items-center gap-4 mb-4">
                            <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                            <div>
                                <h3 className="font-bold">{t.name}</h3>
                                <p className="text-sm text-purple-600">{t.position}</p>
                            </div>
                        </div>
                        <p className="text-gray-600 branch-clamp-3 italic mb-4">"{t.content}"</p>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(t)} className="flex-1 bg-blue-100 text-blue-600 py-1 rounded flex justify-center"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(t.id)} className="flex-1 bg-red-100 text-red-600 py-1 rounded flex justify-center"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 relative">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4"><X size={24} /></button>
                        <h2 className="text-2xl font-bold mb-4">{editing ? 'Edit' : 'Add'} Testimonial</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input className="w-full p-2 border rounded" placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            <input className="w-full p-2 border rounded" placeholder="Position" value={formData.position} onChange={e => setFormData({ ...formData, position: e.target.value })} required />
                            <textarea className="w-full p-2 border rounded" placeholder="Content" value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} required rows={3} />
                            <input className="w-full p-2 border rounded" placeholder="Avatar URL" value={formData.avatar} onChange={e => setFormData({ ...formData, avatar: e.target.value })} required />
                            <button className="w-full bg-purple-600 text-white py-2 rounded font-bold hover:bg-purple-700">Save</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Testimonials;
