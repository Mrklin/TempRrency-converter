
import { useState } from 'react';

const Temperature = () => {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  // Update Fahrenheit when Celsius changes
  const handleCelsiusChange = (e) => {
    const val = e.target.value;
    setCelsius(val);
    if (val === '') {
      setFahrenheit('');
    } else {
      setFahrenheit(((parseFloat(val) * 9) / 5 + 32).toFixed(2));
    }
  };

  // Update Celsius when Fahrenheit changes
  const handleFahrenheitChange = (e) => {
    const val = e.target.value;
    setFahrenheit(val);
    if (val === '') {
      setCelsius('');
    } else {
      setCelsius(((parseFloat(val) - 32) * 5 / 9).toFixed(2));
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-600">Celsius (°C)</label>
        <input
          type="number"
          value={celsius}
          onChange={handleCelsiusChange}
          placeholder="Enter °C"
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-xl font-bold text-slate-700"
        />
      </div>

      <div className="flex items-center justify-center text-gray-400">
        <span className="text-2xl">⇅</span>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-600">Fahrenheit (°F)</label>
        <input
          type="number"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
          placeholder="Enter °F"
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-xl font-bold text-slate-700"
        />
      </div>
    </div>
  );
};

export default Temperature;