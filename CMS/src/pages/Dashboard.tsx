import { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [projectCount, setProjectCount] = useState(0);
    const [teamCount, setTeamCount] = useState(0);
    const [serviceCount, setServiceCount] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const projects = await axios.get('http://localhost:8000/projects');
                setProjectCount(projects.data.length);
                const team = await axios.get('http://localhost:8000/team');
                setTeamCount(team.data.length);
                const services = await axios.get('http://localhost:8000/services');
                setServiceCount(services.data.length);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-8">
                Welcome to BuiliTech CMS
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
                    <h2 className="text-xl font-semibold text-purple-800">Projects</h2>
                    <p className="text-4xl font-bold text-gray-800 mt-2">{projectCount}</p>
                </div>
                <div className="bg-pink-50 p-6 rounded-lg border border-pink-100">
                    <h2 className="text-xl font-semibold text-pink-800">Team Members</h2>
                    <p className="text-4xl font-bold text-gray-800 mt-2">{teamCount}</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                    <h2 className="text-xl font-semibold text-blue-800">Services</h2>
                    <p className="text-4xl font-bold text-gray-800 mt-2">{serviceCount}</p>
                </div>
            </div>
            <p className="mt-8 text-gray-600">
                Use the sidebar to manage your website content. Changes made here will be reflected on the main website immediately.
            </p>
        </div>
    );
};

export default Dashboard;
