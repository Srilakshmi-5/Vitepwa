import { useState } from 'react'
import './App.css'

export default function App() {
  const [price, setPrice] = useState(null)
  const [loading, setLoading] = useState(false)

  const getCrypto = async () => {
    setLoading(true)

    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=inr'
    )
    const data = await res.json()

    setPrice(data.bitcoin.inr)
    setLoading(false)
  }

  return (
    <div className="container">
      <h1>💰 Crypto Price App</h1>

      <button onClick={getCrypto}>
        {loading ? 'Loading...' : 'Get Bitcoin Price'}
      </button>

      {price && (
        <div className="card">
          <h2>Bitcoin Price</h2>
          <p>₹ {price}</p>
        </div>
      )}
    </div>
  )
}