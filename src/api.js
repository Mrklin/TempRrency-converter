// src/api.js

// Fetch conversion rates
export const fetchExchangeRates = async (baseCurrency) => {
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${baseCurrency}`);
    const data = await res.json();
    return data.rates;
  } catch (error) {
    console.error("Error fetching rates:", error);
    return null;
  }
};

// Fetch country details based on currency code
export const fetchCountryData = async (currencyCode) => {
  try {
    // Handling edge cases like EUR/USD which are used by many countries
    if (currencyCode === 'EUR') currencyCode = 'EUR'; 
    
    const res = await fetch(`https://restcountries.com/v3.1/currency/${currencyCode}`);
    const data = await res.json();
    
    // If multiple countries use the currency, we just take the first one or a specific logic
    // For simplicity, we return the first result or a specific major country logic could be added
    return data[0]; 
  } catch (error) {
    console.error("Error fetching country data:", error);
    return null;
  }
};