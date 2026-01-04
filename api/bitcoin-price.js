export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const response = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd'
    );

    if (!response.ok) {
      throw new Error(`CoinGecko API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const bitcoinPrice = data.bitcoin.usd;

    // Cache for 30 seconds
    res.setHeader('Cache-Control', 'public, max-age=30');
    return res.status(200).json({ price: bitcoinPrice });
  } catch (error) {
    console.error('Bitcoin price fetch error:', error);
    return res.status(500).json({ error: 'Failed to fetch Bitcoin price' });
  }
}
