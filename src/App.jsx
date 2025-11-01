import { useState } from 'react'
import './App.css'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  // ✅ handle auto-change when both currency same
  const handleFromChange = (currency) => {
    setFrom(currency)
    if (currency === to) {
      const newTo = options.find((opt) => opt !== currency)
      setTo(newTo || "inr")
    }
  }

  return (
    <div className="w-full h-screen flex justify-center items-center bg-cover"
      style={{ backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg')` }}>
      <div className="max-w-md w-full bg-white/30 backdrop-blur-sm p-5 rounded-lg">
        <form onSubmit={(e) => { e.preventDefault(); convert(); }}>
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={handleFromChange}
            selectCurrency={from}
            onAmountChange={setAmount}
          />

          <div className="relative w-full h-0.5">
            <button
              type="button"
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
              onClick={swap}
            >
              swap
            </button>
          </div>

          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={to}  
            amountDisable
          />

          <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg mt-3">
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
