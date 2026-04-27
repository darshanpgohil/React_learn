import { useState } from "react"
import "../EV.css"

export const State = () => {
    //console.log(useState())
    // let arr = useState(0)
    // console.log(arr)
    // let value = 0
    const [value, setValue] = useState(0)
    const handleButtonClick = () => {
        // value++
        // console.log(value)
        setValue(() => value + 1)
    }
    console.log("Parent Component Render")
    return(
        <>
            <div className="flex flex-col items-center justify-center m-auto">
                <h1 className={"text-3xl font-extrabold"}>{value}</h1>
                <button onClick={handleButtonClick} className={"bg-slate-950 text-2xl text-white p-6 rounded-xl cursor-pointer"}>INCREMENT</button>
            </div>

            <ChildComponent val = {value}></ChildComponent>
        </>
    )
}

const ChildComponent = ({ val }) => {
    console.log("Child Component Render")
    return(
        <>
            <div className="main-div">
                <h1>Child Component Is Created - {val}</h1>
            </div>
        </>
    )
}