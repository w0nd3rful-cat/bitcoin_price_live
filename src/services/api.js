// Fetch Bitcoin price data from our serverless API
export const fetchBitcoinPrice = async () => {
  const response = await fetch('/api/bitcoin-price');

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  const data = await response.json();

  return {
    price: data.price,
  };
};
