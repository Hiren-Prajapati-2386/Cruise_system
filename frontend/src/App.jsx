import React, { useState } from 'react';
import CruiseDashboard from './components/CruiseDashboard';
import BookingForm from './components/BookingForm';

function App() {
  const [selectedCruise, setSelectedCruise] = useState(null);
  const [bookingConfig, setBookingConfig] = useState(null);

  const handleSelectCruise = (cruise) => {
    setSelectedCruise(cruise);
  };

  const handleProceedToCheckout = (config) => {
    setBookingConfig(config);
    console.log("Proceeding to checkout with:", config);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Simple Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => { setSelectedCruise(null); setBookingConfig(null); }}>
              <span className="text-2xl font-black tracking-tighter">ODYSSEUS</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {!selectedCruise ? (
          <CruiseDashboard onSelectCruise={handleSelectCruise} />
        ) : !bookingConfig ? (
          <BookingForm 
            cruise={selectedCruise} 
            onBack={() => setSelectedCruise(null)} 
            onProceedToCheckout={handleProceedToCheckout}
          />
        ) : (
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Checkout Configuration Saved!</h2>
            <p className="text-gray-500 mb-6">Final checkout screen coming next!</p>
            <button 
              onClick={() => setBookingConfig(null)}
              className="text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              &larr; Back to Booking Form
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
