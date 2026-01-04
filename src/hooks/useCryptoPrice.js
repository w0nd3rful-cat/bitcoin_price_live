import { useState, useEffect } from 'react';
import { fetchBitcoinPrice } from '../services/api';

const STORAGE_KEY = 'bitcoin_price_cache';

export const useCryptoPrice = () => {
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch price from API and update state
  const updatePrice = async () => {
    try {
      setError(null);
      const data = await fetchBitcoinPrice();
      setPrice(data.price);
      setLoading(false);

      // Save to localStorage for backup
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Try to load from localStorage on API failure
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const data = JSON.parse(cached);
        setPrice(data.price);
        setError('Using cached price (API unavailable)');
      } else {
        setError('Failed to fetch price');
      }
      setLoading(false);
    }
  };

  // Initial fetch and set up auto-refresh interval
  useEffect(() => {
    updatePrice();

    const intervalId = setInterval(updatePrice, 2000);

    // Cleanup interval on unmount
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return {
    price,
    loading,
    error,
  };
};
