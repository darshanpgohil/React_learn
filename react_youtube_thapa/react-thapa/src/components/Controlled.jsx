import { useState } from "react";

export const Controlled = () => {
    const [inValue, setInValue] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault()
        const inputVal = document.querySelector("#nameVal").value
        console.log(inputVal)
        setInValue("")
    }

    const handleChange = (e) => {
        setInValue(e.target.value)
    }
  
    return (
    <>
      <form className="flex flex-col justify-center items-center gap-4" onSubmit={handleSubmit}>
        <h1>Controlled vs Uncontrolled</h1>

        <h4 className="text-xl">Enter The Name : </h4>
        <input type="text" name="name" id="nameVal" className="border border-b-red-100 text-xl p-2 rounded-[4px]" value={inValue} onChange={handleChange} />

        <button type="submit" className="bg-slate-950 text-white p-4 rounded-[4px] text-xl cursor-pointer">Submit</button>
      </form>
    </>
  );
};
