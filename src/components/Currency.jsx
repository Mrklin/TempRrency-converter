// src/components/CurrencyConverter.jsx
import { useState, useEffect } from 'react';
import { fetchExchangeRates, fetchCountryData } from '../api';

const Currency = () => {
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [countryInfo, setCountryInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Initial Data Fetch
  useEffect(() => {
    const getRates = async () => {
      const data = await fetchExchangeRates(fromCurrency);
      if (data) {
        setRates(data);
        setLoading(false);
      }
    };
    getRates();
  }, [fromCurrency]);

  // 2. Calculate Conversion whenever relevant state changes
  useEffect(() => {
    if (rates[toCurrency]) {
      const result = (amount * rates[toCurrency]).toFixed(2);
      setConvertedAmount(result);
    }
  }, [amount, rates, toCurrency]);

  // 3. Fetch Country Info for the "Target" currency
  useEffect(() => {
    const getCountry = async () => {
      const data = await fetchCountryData(toCurrency);
      setCountryInfo(data);
    };
    if (toCurrency) getCountry();
  }, [toCurrency]);

  if (loading) return <div className="text-center py-10 text-gray-500">Loading Exchange Rates...</div>;

  return (
    <div className="flex flex-col gap-6">
      
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-3 mt-1 bg-gray-50 border border-gray-200 rounded-lg text-lg font-semibold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">From</label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full p-3 mt-1 bg-gray-50 border border-gray-200 rounded-lg font-medium"
          >
            {Object.keys(rates).map((currency) => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">To</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full p-3 mt-1 bg-gray-50 border border-gray-200 rounded-lg font-medium"
          >
            {Object.keys(rates).map((currency) => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Display */}
      <div className="bg-indigo-50 p-6 rounded-xl text-center border border-indigo-100">
        <p className="text-gray-500 text-sm mb-1">
          {amount} {fromCurrency} =
        </p>
        <p className="text-4xl font-bold text-indigo-600">
          {convertedAmount} {toCurrency}
        </p>
        <p className="text-xs text-gray-400 mt-2">
          1 {fromCurrency} = {rates[toCurrency]?.toFixed(4)} {toCurrency}
        </p>
      </div>

      {/* Country Insights Card */}
      {countryInfo && (
        <div className="mt-2 pt-4 border-t border-gray-100 animate-slide-up">
          <div className="flex items-center gap-4 mb-4">
            <img 
              src={countryInfo.flags.svg} 
              alt={countryInfo.name.common} 
              className="w-16 h-10 object-cover rounded shadow-sm"
            />
            <div>
              <h3 className="font-bold text-lg text-gray-800">{countryInfo.name.common}</h3>
              <p className="text-xs text-gray-500">{countryInfo.region}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <div>
              <span className="block text-gray-400 text-xs">Capital</span>
              <span className="font-medium">{countryInfo.capital?.[0]}</span>
            </div>
            <div>
              <span className="block text-gray-400 text-xs">Population</span>
              <span className="font-medium">{(countryInfo.population / 1000000).toFixed(1)} M</span>
            </div>
            <div className="col-span-2">
               <span className="block text-gray-400 text-xs">Fun Fact</span>
               <span className="text-gray-600 italic">
                 Did you know? People in {countryInfo.name.common} drive on the {countryInfo.car.side} side of the road.
               </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Currency;