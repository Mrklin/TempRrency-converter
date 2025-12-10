// src/App.jsx
import { useState } from 'react';
import Currency from './components/Currency';
import Temperature from './components/Temperature';

function App() {
  const [mode, setMode] = useState('currency'); // 'currency' or 'temperature'

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4">
      
      {/* Main Card Container */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Header & Toggle */}
        <div className="bg-slate-900 p-6 text-white text-center">
          <h1 className="text-2xl font-bold mb-4">Unit Converter</h1>
          
          {/* Custom Toggle Switch */}
          <div className="inline-flex bg-slate-700 p-1 rounded-full relative">
            <button
              onClick={() => setMode('currency')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                mode === 'currency' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              Currency
            </button>
            <button
              onClick={() => setMode('temperature')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                mode === 'temperature' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              Temperature
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {mode === 'currency' ? <Currency /> : <Temperature />}
        </div>

      </div>
      
      <p className="mt-4 text-gray-400 text-xs">Real-time data provided by Open Exchange Rates & RestCountries</p>
    </div>
  );
}

export default App;