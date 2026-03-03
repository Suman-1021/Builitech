import { useState, useEffect } from 'react';
import axios from 'axios';

const Hero = () => {
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        primary_button_text: '',
        secondary_button_text: '',
        image: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHero();
    }, []);

    const fetchHero = async () => {
        try {
            const res = await axios.get('http://localhost:8000/hero');
            if (res.data) {
                setFormData(res.data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/hero', formData);
            alert('Hero section updated successfully!');
        } catch (err) {
            console.error(err);
            alert('Failed to update hero section.');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="p-6 bg-white rounded-lg shadow-md max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Hero Section</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 font-bold text-lg"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                    <textarea
                        required
                        value={formData.subtitle}
                        onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg h-32 resize-none"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Primary Button Text</label>
                        <input
                            type="text"
                            required
                            value={formData.primary_button_text}
                            onChange={e => setFormData({ ...formData, primary_button_text: e.target.value })}
                            className="w-full p-3 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Button Text</label>
                        <input
                            type="text"
                            required
                            value={formData.secondary_button_text}
                            onChange={e => setFormData({ ...formData, secondary_button_text: e.target.value })}
                            className="w-full p-3 border border-gray-300 rounded-lg"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hero Image URL</label>
                    <input
                        type="text"
                        required
                        value={formData.image}
                        onChange={e => setFormData({ ...formData, image: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    {formData.image && (
                        <div className="mt-4">
                            <img src={formData.image} alt="Hero Preview" className="w-full h-48 object-cover rounded-lg" />
                        </div>
                    )}
                </div>
                <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition">
                    Update Hero Section
                </button>
            </form>
        </div>
    );
};

export default Hero;
