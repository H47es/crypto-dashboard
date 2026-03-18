import { useEffect, useState } from 'react'
import './styles.css'
import { getCoins } from './services/api'
import CoinList from './components/CoinList'
import PriceChart from './components/PriceChart'


function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filteredCoins = Array.isArray(coins) ? coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  ) : [];

  const topCoins = Array.isArray(coins) ? [...coins].sort((a, b) => b.market_cap - a.market_cap).slice(0, 5)
    : [];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCoins();
        console.log(data);
        setCoins(data);
      } catch (error) {
        console.error("Error fetching coins:", error);
        setError("Failed to fetch coins");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  return (
    <div className='container'>
      <div className='header'>
        <h1>Crypto Dashboard</h1>
        <input
          placeholder="Search coin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="top-coins">
        {topCoins.map(coin => (
          <div key={coin.id} className="coin-card">
            <img src={coin.image} alt={coin.name} width={30} />
            <span>{coin.name}</span>
            <span>${coin.current_price.toLocaleString()}</span>
            <span style={{ color: coin.price_change_percentage_24h >= 0 ? 'green' : 'red', fontWeight: 'bold' }}>
              {coin.price_change_percentage_24h?.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>

      {error && <p>{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <CoinList coins={filteredCoins} />

          <h2>Market Price Chart</h2>

          {filteredCoins.length > 0 && <PriceChart coins={filteredCoins} />}
        </>
      )}
    </div>
  )
}

export default App;
