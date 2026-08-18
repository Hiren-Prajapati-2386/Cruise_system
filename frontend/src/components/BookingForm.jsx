import React, { useState, useEffect } from 'react';
import { fetchPriceBreakdown } from '../services/api';

const BookingForm = ({ cruise, onBack, onProceedToCheckout }) => {
    const [passengers, setPassengers] = useState([{ age: 30 }]); // Default 1 adult
    const [wantsInsurance, setWantsInsurance] = useState(false);
    const [wantsWifi, setWantsWifi] = useState(false);
    const [wantsExcursion, setWantsExcursion] = useState(false);
    const [promoCode, setPromoCode] = useState('');
    const [appliedPromo, setAppliedPromo] = useState('');

    const [priceData, setPriceData] = useState(null);
    const [loadingPrice, setLoadingPrice] = useState(false);
    const [priceError, setPriceError] = useState(null);

    const updatePrice = async () => {
        if (passengers.length === 0) {
            setPriceData(null);
            setPriceError("Please add at least one passenger.");
            return;
        }

        setLoadingPrice(true);
        setPriceError(null);
        try {
            const data = await fetchPriceBreakdown({
                cruise_id: cruise.id,
                passengers,
                wants_insurance: wantsInsurance,
                wants_wifi: wantsWifi,
                wants_excursion: wantsExcursion,
                promo_code: appliedPromo || null
            });
            setPriceData(data);
        } catch (err) {
            setPriceError(err.message);
            setPriceData(null);
        } finally {
            setLoadingPrice(false);
        }
    };

    // Recalculate price whenever inputs change
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            updatePrice();
        }, 300); // debounce API calls
        return () => clearTimeout(timeoutId);
    }, [passengers, wantsInsurance, wantsWifi, wantsExcursion, appliedPromo]);

    const handleAddPassenger = () => {
        if (passengers.length >= 6) {
            alert("Maximum 6 passengers allowed.");
            return;
        }
        if (passengers.length >= cruise.capacity_left) {
            alert(`Only ${cruise.capacity_left} spots left!`);
            return;
        }
        setPassengers([...passengers, { age: 30 }]);
    };

    const handleRemovePassenger = (index) => {
        const newPax = [...passengers];
        newPax.splice(index, 1);
        setPassengers(newPax);
    };

    const handleAgeChange = (index, newAge) => {
        const newPax = [...passengers];
        newPax[index].age = parseInt(newAge) || 0;
        setPassengers(newPax);
    };

    const handleApplyPromo = (e) => {
        e.preventDefault();
        setAppliedPromo(promoCode);
    };

    return (
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <button onClick={onBack} className="text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 flex items-center">
                &larr; Back to Cruises
            </button>
            
            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* Configuration Form */}
                <div className="lg:w-2/3 bg-white shadow-sm rounded-2xl border border-gray-200 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                        <h2 className="text-xl font-bold text-gray-900">Configure Your Booking</h2>
                        <p className="text-sm text-gray-500">{cruise.destination} • {cruise.nights} Nights</p>
                    </div>

                    <div className="p-6 space-y-8">
                        {/* Passengers Section */}
                        <section>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">Passengers</h3>
                                <button 
                                    onClick={handleAddPassenger}
                                    className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1 rounded-md"
                                >
                                    + Add Passenger
                                </button>
                            </div>
                            <div className="space-y-3">
                                {passengers.map((pax, idx) => (
                                    <div key={idx} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                        <span className="text-sm font-medium text-gray-500 w-24">Passenger {idx + 1}</span>
                                        <div className="flex-1">
                                            <label className="block text-xs text-gray-500 mb-1">Age</label>
                                            <input 
                                                type="number" 
                                                min="0" max="120"
                                                value={pax.age}
                                                onChange={(e) => handleAgeChange(idx, e.target.value)}
                                                className="block w-24 rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm p-2 border"
                                            />
                                        </div>
                                        {passengers.length > 1 && (
                                            <button 
                                                onClick={() => handleRemovePassenger(idx)}
                                                className="text-red-500 hover:text-red-700 p-2"
                                                title="Remove"
                                            >
                                                ✕
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <hr className="border-gray-100" />

                        {/* Optional Services Section */}
                        <section>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Optional Services</h3>
                            <div className="space-y-4">
                                <label className="flex items-start">
                                    <div className="flex items-center h-5">
                                        <input type="checkbox" checked={wantsInsurance} onChange={(e) => setWantsInsurance(e.target.checked)} className="focus:ring-black h-4 w-4 text-black border-gray-300 rounded" />
                                    </div>
                                    <div className="ml-3 text-sm">
                                        <span className="font-medium text-gray-900">Travel Insurance</span>
                                        <p className="text-gray-500">$80 per passenger</p>
                                    </div>
                                </label>
                                <label className="flex items-start">
                                    <div className="flex items-center h-5">
                                        <input type="checkbox" checked={wantsWifi} onChange={(e) => setWantsWifi(e.target.checked)} className="focus:ring-black h-4 w-4 text-black border-gray-300 rounded" />
                                    </div>
                                    <div className="ml-3 text-sm">
                                        <span className="font-medium text-gray-900">Wi-Fi Package</span>
                                        <p className="text-gray-500">$15 per passenger, per night</p>
                                    </div>
                                </label>
                                <label className="flex items-start">
                                    <div className="flex items-center h-5">
                                        <input type="checkbox" checked={wantsExcursion} onChange={(e) => setWantsExcursion(e.target.checked)} className="focus:ring-black h-4 w-4 text-black border-gray-300 rounded" />
                                    </div>
                                    <div className="ml-3 text-sm">
                                        <span className="font-medium text-gray-900">Shore Excursion</span>
                                        <p className="text-gray-500">$120 per passenger</p>
                                    </div>
                                </label>
                            </div>
                        </section>

                        <hr className="border-gray-100" />

                        {/* Promo Code Section */}
                        <section>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Promotional Code</h3>
                            <form onSubmit={handleApplyPromo} className="flex gap-3">
                                <input 
                                    type="text" 
                                    value={promoCode} 
                                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                    placeholder="Enter code" 
                                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm p-2 border uppercase"
                                />
                                <button type="submit" className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-md text-sm transition-colors border border-gray-200">
                                    Apply
                                </button>
                            </form>
                            {appliedPromo && !priceError && (
                                <p className="mt-2 text-sm text-green-600">Promo code applied!</p>
                            )}
                        </section>

                    </div>
                </div>

                {/* Live Pricing Breakdown Panel */}
                <div className="lg:w-1/3">
                    <div className="bg-white shadow-sm rounded-2xl border border-gray-200 sticky top-6">
                        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                            <h2 className="text-lg font-bold text-gray-900">Price Summary</h2>
                        </div>
                        
                        <div className="p-6">
                            {loadingPrice && !priceData ? (
                                <div className="animate-pulse space-y-4">
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                                </div>
                            ) : priceError ? (
                                <div className="text-red-500 text-sm p-3 bg-red-50 rounded-lg border border-red-100">
                                    {priceError}
                                </div>
                            ) : priceData ? (
                                <div className="space-y-4 text-sm text-gray-600">
                                    <div className="flex justify-between">
                                        <span>Base Fare ({passengers.length} pax)</span>
                                        <span className="font-medium text-gray-900">${priceData.base_fare_total.toFixed(2)}</span>
                                    </div>
                                    {priceData.discount_amount > 0 && (
                                        <div className="flex justify-between text-green-600">
                                            <span>Discounts (Group/Promo)</span>
                                            <span>-${priceData.discount_amount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {priceData.services_total > 0 && (
                                        <div className="flex justify-between">
                                            <span>Optional Services</span>
                                            <span className="font-medium text-gray-900">${priceData.services_total.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="pt-4 border-t border-gray-100 flex justify-between font-medium text-gray-900">
                                        <span>Subtotal</span>
                                        <span>${priceData.subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500">
                                        <span>Taxes (12%)</span>
                                        <span>${priceData.tax_amount.toFixed(2)}</span>
                                    </div>
                                    <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                                        <span className="text-lg font-bold text-gray-900">Total</span>
                                        <span className="text-2xl font-black text-gray-900">${priceData.final_total.toFixed(2)}</span>
                                    </div>

                                    <button 
                                        onClick={() => onProceedToCheckout({
                                            cruise,
                                            passengers,
                                            wantsInsurance,
                                            wantsWifi,
                                            wantsExcursion,
                                            promoCode: appliedPromo,
                                            priceData
                                        })}
                                        className="w-full mt-6 bg-black hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 shadow-sm"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BookingForm;
