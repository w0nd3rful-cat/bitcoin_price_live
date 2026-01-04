// Fetch Bitcoin price data from CoinGecko API
export const fetchBitcoinPrice = async () => {
  const response = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd'
  );

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  const data = await response.json();
  const bitcoinData = data.bitcoin;

  return {
    price: bitcoinData.usd,
  };
};
