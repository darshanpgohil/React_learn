import { useState } from "react"

export const Counter = () => {
    const [counters, setCounters] = useState(0)
    
    const handleButtonClick = () => {
        setCounters(() => counters + 1)
        console.log("inner", counters)
    }

    console.log("outer", counters)
    
    
    return(
        <>
            <div className="flex flex-col justify-center align-center w-full gap-5">
                <h1 className="text-center">Counter using UseState</h1>

                <p className="text-center font-bold text-xl">{counters}</p>

                <button onClick={handleButtonClick} className="bg-slate-950 text-white text-2xl p-4 align-center w-64 mx-auto cursor-pointer">Increment</button>
            </div>
        </>
    )
}