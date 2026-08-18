import React, { useState } from 'react';
import CruiseDashboard from './components/CruiseDashboard';
import BookingForm from './components/BookingForm';
import Checkout from './components/Checkout';

function App() {
  const [selectedCruise, setSelectedCruise] = useState(null);
  const [bookingConfig, setBookingConfig] = useState(null);

  const handleSelectCruise = (cruise) => {
    setSelectedCruise(cruise);
  };

  const handleProceedToCheckout = (config) => {
    setBookingConfig(config);
  };

  const handleReset = () => {
    setSelectedCruise(null);
    setBookingConfig(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Simple Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={handleReset}>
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
          <Checkout 
            bookingConfig={bookingConfig} 
            onBack={() => setBookingConfig(null)}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;
