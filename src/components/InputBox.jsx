import React, { useId } from 'react'

const InputBox = ({
    amountLabel,
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = ""
}) => {

    const inputID = useId()

  return (
            <div className={`bg-white p-4 rounded-lg text-sm flex `}>
            <div className="w-1/2">
                <label htmlFor={inputID} className="text-black text-lg sm:text-xl md:text-2xl lg:text-3xl whitespace-nowrap font-medium mb-2 inline-block ">
                    {amountLabel}
                </label>
                <input 
                    className="text-gray-700  border-2 rounded-lg border-black  text-shadow-gray-500 text-2xl w-full bg-transparent py-1.5 px-1.5 "
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    id={inputID}
                    onChange={(e)=> onAmountChange && onAmountChange(e.target.value)}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className=" text-black text-lg sm:text-xl md:text-2xl lg:text-3xl whitespace-nowrap font-semibold bg-transparent px-1.5  w-full text-right" > Convert {label}</p>
                <select
                    className="rounded-lg py-1 text-black text-xl uppercase font-semibold cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                    >
                    
                         {currencyOptions.map((currency) => (
                            <option key={currency} value={currency}>
                            {currency}
                            </option>
                        ))}
                
                </select>
            </div>
        </div>
    );
  
}

export default InputBox