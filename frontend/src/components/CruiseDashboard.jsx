import React, { useState, useEffect } from 'react';
import { fetchCruises } from '../services/api';

const CruiseDashboard = ({ onSelectCruise }) => {
    const [cruises, setCruises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadCruises = async () => {
            try {
                const data = await fetchCruises();
                setCruises(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadCruises();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center">
                Failed to load cruises: {error}
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
                    Discover Your Next Adventure
                </h1>
                <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                    Choose from our world-class cruise selection.
                </p>
            </div>

            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {cruises.map((cruise) => (
                    <div 
                        key={cruise.id} 
                        className="bg-white overflow-hidden shadow-lg rounded-2xl border border-gray-100 transition duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                    >
                        <div className="p-6 flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{cruise.destination}</h3>
                                    <p className="text-sm font-medium text-gray-500 mt-1">{cruise.cruise_line} • {cruise.ship}</p>
                                </div>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-800">
                                    {cruise.nights} Nights
                                </span>
                            </div>
                            
                            <div className="mt-6 flex justify-between items-end">
                                <div>
                                    <p className="text-sm text-gray-500">From (per adult)</p>
                                    <p className="text-2xl font-bold text-gray-900">${cruise.adult_fare}</p>
                                </div>
                                <div className="text-right">
                                    <p className={`text-sm font-medium ${cruise.capacity_left > 5 ? 'text-green-600' : 'text-orange-500'}`}>
                                        {cruise.capacity_left} spots left
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="px-6 pb-6 pt-2">
                            <button
                                onClick={() => onSelectCruise(cruise)}
                                disabled={cruise.capacity_left === 0}
                                className={`w-full flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white ${
                                    cruise.capacity_left === 0 
                                    ? 'bg-gray-300 cursor-not-allowed' 
                                    : 'bg-black hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900'
                                }`}
                            >
                                {cruise.capacity_left === 0 ? 'Sold Out' : 'Book Now'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CruiseDashboard;
