import { useCryptoPrice } from './hooks/useCryptoPrice';
import './App.css';

function App() {
  const { price, loading, error } = useCryptoPrice();

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="app-container">
      <div className={`card ${error && !price ? 'error' : ''}`}>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : price !== null ? (
          <>
            <h1 className="price-title">Bitcoin Price</h1>
            <div className="price-display">{formatPrice(price)}</div>
          </>
        ) : null}

        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
}

export default App;
