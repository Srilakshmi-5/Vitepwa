import { useState } from 'react'

export default function App() {
  const [price, setPrice] = useState(null)

  const getCrypto = async () => {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=inr'
    )
    const data = await res.json()
    setPrice(data.bitcoin.inr)
  }

  return (
    <div>
      <h1>Crypto Price App</h1>

      <button onClick={getCrypto}>
        Get Bitcoin Price
      </button>

      {price && <h2>₹ {price}</h2>}
    </div>
  )
}