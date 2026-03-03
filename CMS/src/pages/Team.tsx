import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X, Linkedin, Twitter } from 'lucide-react';

interface TeamMember {
    id: number;
    name: string;
    role: string;
    image: string;
    bio: string;
    linkedin?: string;
    twitter?: string;
}

const Team = () => {
    const [team, setTeam] = useState<TeamMember[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        image: '',
        bio: '',
        linkedin: '',
        twitter: ''
    });

    useEffect(() => {
        fetchTeam();
    }, []);

    const fetchTeam = async () => {
        try {
            const res = await axios.get('http://localhost:8000/team');
            setTeam(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (member: TeamMember) => {
        setEditingMember(member);
        setFormData({
            name: member.name,
            role: member.role,
            image: member.image,
            bio: member.bio,
            linkedin: member.linkedin || '',
            twitter: member.twitter || ''
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure?')) {
            await axios.delete(`http://localhost:8000/team/${id}`);
            fetchTeam();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingMember) {
                await axios.put(`http://localhost:8000/team/${editingMember.id}`, formData);
            } else {
                await axios.post('http://localhost:8000/team', formData);
            }
            setIsModalOpen(false);
            setEditingMember(null);
            setFormData({ name: '', role: '', image: '', bio: '', linkedin: '', twitter: '' });
            fetchTeam();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Team Members</h1>
                <button
                    onClick={() => { setIsModalOpen(true); setEditingMember(null); }}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition"
                >
                    <Plus size={20} /> Add Member
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {team.map(member => (
                    <div key={member.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition">
                        <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mx-auto object-cover mb-4" />
                        <h3 className="text-xl font-bold text-center">{member.name}</h3>
                        <p className="text-purple-600 text-sm text-center mb-2">{member.role}</p>
                        <p className="text-gray-600 text-xs text-center line-clamp-2 mb-4">{member.bio}</p>
                        <div className="flex justify-center gap-2 mb-4">
                            {member.linkedin && <Linkedin size={16} className="text-blue-600" />}
                            {member.twitter && <Twitter size={16} className="text-blue-400" />}
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(member)} className="flex-1 bg-blue-50 text-blue-600 py-1 rounded hover:bg-blue-100 flex justify-center"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(member.id)} className="flex-1 bg-red-50 text-red-600 py-1 rounded hover:bg-red-100 flex justify-center"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 relative">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-500"><X size={24} /></button>
                        <h2 className="text-2xl font-bold mb-6">{editingMember ? 'Edit Member' : 'Add Member'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input type="text" placeholder="Name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full p-2 border rounded" />
                            <input type="text" placeholder="Role" required value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} className="w-full p-2 border rounded" />
                            <input type="text" placeholder="Image URL" required value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="w-full p-2 border rounded" />
                            <textarea placeholder="Bio" required value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} className="w-full p-2 border rounded" rows={3}></textarea>
                            <input type="text" placeholder="LinkedIn URL (Optional)" value={formData.linkedin} onChange={e => setFormData({ ...formData, linkedin: e.target.value })} className="w-full p-2 border rounded" />
                            <input type="text" placeholder="Twitter URL (Optional)" value={formData.twitter} onChange={e => setFormData({ ...formData, twitter: e.target.value })} className="w-full p-2 border rounded" />
                            <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded font-bold hover:bg-purple-700">{editingMember ? 'Update' : 'Create'}</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Team;
