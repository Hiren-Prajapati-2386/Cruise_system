import React, { useState } from 'react';
import { createBooking } from '../services/api';

const Checkout = ({ bookingConfig, onBack, onReset }) => {
    const [firstName, setFirstName] = useState('Hiren');
    const [lastName, setLastName] = useState('Prajapati');
    const [email, setEmail] = useState('hhprajapati123@gmail.com');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [successData, setSuccessData] = useState(null);

    const handleConfirmBooking = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        // Map frontend config to backend schema
        const payload = {
            customer_id: 1, // Hardcoded to seeded customer for now
            cruise_id: bookingConfig.cruise.id,
            promo_code: bookingConfig.promoCode || null,
            passengers: bookingConfig.passengers,
            wants_insurance: bookingConfig.wantsInsurance,
            wants_wifi: bookingConfig.wantsWifi,
            wants_excursion: bookingConfig.wantsExcursion
        };

        try {
            const data = await createBooking(payload);
            setSuccessData(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (successData) {
        return (
            <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
                <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                        <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Booking Confirmed!</h2>
                    <p className="text-gray-500 mb-8">Thank you, {firstName}. Your cruise has been successfully booked.</p>
                    
                    <div className="bg-gray-50 rounded-xl p-6 text-left border border-gray-200 mb-8">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Booking Reference</p>
                                <p className="text-lg font-bold text-gray-900">ODY-{successData.id.toString().padStart(6, '0')}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Paid</p>
                                <p className="text-lg font-bold text-gray-900">${successData.total_amount.toFixed(2)}</p>
                            </div>
                            <div className="col-span-2 mt-4">
                                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Cruise</p>
                                <p className="text-md font-medium text-gray-900">{bookingConfig.cruise.ship} • {bookingConfig.cruise.destination}</p>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={onReset}
                        className="bg-black hover:bg-gray-800 text-white font-medium py-3 px-8 rounded-xl transition-colors shadow-sm"
                    >
                        Book Another Cruise
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <button onClick={onBack} className="text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 flex items-center">
                &larr; Back to Configuration
            </button>
            
            <div className="bg-white shadow-sm rounded-2xl border border-gray-200 overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                    <h2 className="text-xl font-bold text-gray-900">Final Checkout</h2>
                    <p className="text-sm text-gray-500">Please confirm your details</p>
                </div>

                <div className="flex flex-col md:flex-row">
                    {/* Customer Details Form */}
                    <div className="p-8 md:w-2/3">
                        <form onSubmit={handleConfirmBooking} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">First Name</label>
                                    <input 
                                        type="text" required 
                                        value={firstName} onChange={(e) => setFirstName(e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm p-2 border" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Last Name</label>
                                    <input 
                                        type="text" required 
                                        value={lastName} onChange={(e) => setLastName(e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm p-2 border" 
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input 
                                    type="email" required 
                                    value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm p-2 border" 
                                />
                                <p className="text-xs text-gray-500 mt-2">Note: For this assessment, this will map to the seeded Customer ID 1.</p>
                            </div>

                            {error && (
                                <div className="text-red-500 text-sm p-4 bg-red-50 rounded-lg border border-red-100">
                                    {error}
                                </div>
                            )}

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:bg-gray-400"
                            >
                                {isSubmitting ? 'Processing...' : `Confirm Booking • $${bookingConfig.priceData.final_total.toFixed(2)}`}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="bg-gray-50 p-8 md:w-1/3 border-l border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                        <div className="space-y-3 text-sm text-gray-600">
                            <p className="font-medium text-gray-900">{bookingConfig.cruise.ship}</p>
                            <p>{bookingConfig.cruise.destination} • {bookingConfig.cruise.nights} Nights</p>
                            <p>{bookingConfig.passengers.length} Passengers</p>
                            
                            <hr className="border-gray-200 my-4" />
                            
                            <div className="flex justify-between font-medium text-gray-900 text-lg">
                                <span>Total</span>
                                <span>${bookingConfig.priceData.final_total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
