import { useState } from "react"

export const LiftingStateUp = () => {
    const [inputValue, setInputValue] = useState("")
    return(
        <>
            <InputState inputValue={inputValue} setInputValue={setInputValue}></InputState>
            <DisplayState inputValue={inputValue}></DisplayState>
        </>
    )
}

const InputState = ({ inputValue, setInputValue }) => {
    return(
        <>
            <input type="text" placeholder="Enter your name" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        </>
    )
}

const DisplayState = ({ inputValue }) => {
    return(
        <>
            <p>Your Typed Value : {inputValue}</p>       
        </>
    )
}