import React, { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/Currencyinfo'
import { ArrowDownUp } from 'lucide-react'


const App = () => {

  const [amount,setAmount] = useState()
  const [to,setTo] = useState("inr")
  const [from,setFrom] = useState("usd")
  const [convertedAmount,setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo)

  const swap = ()=>{
    setTo(from)
    setFrom(to)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

   const convert = () => {
     setConvertedAmount(amount * currencyInfo[to])
   }
  return (
<div
            className="w-full h-screen flex flex-wrap justify-center items-center place bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://static.vecteezy.com/system/resources/previews/040/959/652/non_2x/currency-exchange-concept-with-graph-chart-and-dollar-coin-forex-trading-financial-markets-and-global-economy-design-background-illustration-vector.jpg')`,
            }}
        >
            <div className="w-full px-0.5">
                <h1 className="text-white text-3xl md:text-4xl font-semibold text-center mb-6 drop-shadow-lg">
 💱Currency Converter
</h1>

                <div className="w-full max-w-[600px] mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                           convert()
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                            label="From"
                            amountLabel="Enter Amount"
                            amount={amount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setFrom(currency)}
                            selectCurrency={from}
                            onAmountChange={(amount) => setAmount(amount)}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-3xl bg-blue-900 text-white px-2 py-2 m-1 hover:bg-red-900"
                                onClick={swap}   
                            >
                               <ArrowDownUp/>
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amountLabel="Converted Amount"
                                amount={convertedAmount}
                                currencyOptions={options}
                                onCurrencyChange={(currency)=> setTo(currency)}
                                selectCurrency={to}
                                amountDisable        
                            />
                        </div>
                        <button type="submit" onClick={convert} className="hover:bg-red-800 w-full bg-green-800 text-white px-4 py-3 rounded-lg">
                            Convert {from.toUpperCase()} to {to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
              <h2 className="text-white text-xl text-center fixed bottom-4">
       github: @SidCodesIt
    </h2>
        </div>
    );
}

export default App 