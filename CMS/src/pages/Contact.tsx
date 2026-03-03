import { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

interface ContactMessage {
    id: number;
    name: string;
    email: string;
    phone?: string;
    message: string;
    read: boolean;
}

const Contact = () => {
    const [activeTab, setActiveTab] = useState<'info' | 'messages'>('info');
    const [info, setInfo] = useState({
        email: '',
        phone: '',
        address: '',
        facebook: '',
        twitter: '',
        linkedin: '',
        instagram: ''
    });
    const [messages, setMessages] = useState<ContactMessage[]>([]);

    useEffect(() => {
        fetchInfo();
        fetchMessages();
    }, []);

    const fetchInfo = async () => {
        try {
            const res = await axios.get('http://localhost:8000/contact/info');
            if (res.data) setInfo(res.data);
        } catch (err) { console.error(err); }
    };

    const fetchMessages = async () => {
        try {
            const res = await axios.get('http://localhost:8000/contact/messages');
            setMessages(res.data);
        } catch (err) { console.error(err); }
    };

    const handleInfoSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/contact/info', info);
            alert('Contact info updated!');
        } catch (err) { console.error(err); }
    };

    const markRead = async (id: number) => {
        try {
            await axios.put(`http://localhost:8000/contact/messages/${id}/read`, null, { params: { read: true } });
            fetchMessages();
        } catch (err) { console.error(err); }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Contact Management</h1>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`px-4 py-2 rounded-lg transition ${activeTab === 'info' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                    >
                        Contact Info
                    </button>
                    <button
                        onClick={() => setActiveTab('messages')}
                        className={`px-4 py-2 rounded-lg transition ${activeTab === 'messages' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                    >
                        Messages ({messages.filter(m => !m.read).length})
                    </button>
                </div>
            </div>

            {activeTab === 'info' ? (
                <form onSubmit={handleInfoSubmit} className="max-w-2xl mx-auto space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input className="pl-10 w-full p-2 border rounded" value={info.email} onChange={e => setInfo({ ...info, email: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Phone</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input className="pl-10 w-full p-2 border rounded" value={info.phone} onChange={e => setInfo({ ...info, phone: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Address</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                            <textarea className="pl-10 w-full p-2 border rounded" rows={2} value={info.address} onChange={e => setInfo({ ...info, address: e.target.value })} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Facebook URL</label>
                            <div className="relative">
                                <Facebook className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input className="pl-10 w-full p-2 border rounded" value={info.facebook} onChange={e => setInfo({ ...info, facebook: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Twitter URL</label>
                            <div className="relative">
                                <Twitter className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input className="pl-10 w-full p-2 border rounded" value={info.twitter} onChange={e => setInfo({ ...info, twitter: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
                            <div className="relative">
                                <Linkedin className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input className="pl-10 w-full p-2 border rounded" value={info.linkedin} onChange={e => setInfo({ ...info, linkedin: e.target.value })} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Instagram URL</label>
                            <div className="relative">
                                <Instagram className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input className="pl-10 w-full p-2 border rounded" value={info.instagram} onChange={e => setInfo({ ...info, instagram: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    <button className="w-full bg-purple-600 text-white py-3 rounded font-bold hover:bg-purple-700">Update Contact Info</button>
                </form>
            ) : (
                <div className="space-y-4">
                    {messages.length === 0 ? <p className="text-center text-gray-500">No messages yet.</p> : null}
                    {messages.map(msg => (
                        <div key={msg.id} className={`p-4 border rounded-lg ${msg.read ? 'bg-white' : 'bg-blue-50 border-blue-200'}`}>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold">{msg.name}</h3>
                                    <p className="text-sm text-gray-600">{msg.email} • {msg.phone}</p>
                                </div>
                                {!msg.read && <button onClick={() => markRead(msg.id)} className="text-xs bg-blue-600 text-white px-2 py-1 rounded">Mark Read</button>}
                            </div>
                            <p className="text-gray-800">{msg.message}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Contact;
