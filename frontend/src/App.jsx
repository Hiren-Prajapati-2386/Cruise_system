import React, { useState } from 'react';
import CruiseDashboard from './components/CruiseDashboard';

function App() {
  const [selectedCruise, setSelectedCruise] = useState(null);

  const handleSelectCruise = (cruise) => {
    setSelectedCruise(cruise);
    console.log("Selected Cruise:", cruise);
    // Future step: Navigate to booking form
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Simple Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black tracking-tighter">ODYSSEUS</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {!selectedCruise ? (
          <CruiseDashboard onSelectCruise={handleSelectCruise} />
        ) : (
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">You selected {selectedCruise.ship}</h2>
            <p className="text-gray-500 mb-6">Booking configuration form coming next!</p>
            <button 
              onClick={() => setSelectedCruise(null)}
              className="text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              &larr; Back to Cruises
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
