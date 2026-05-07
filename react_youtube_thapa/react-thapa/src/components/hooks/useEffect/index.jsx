import { useState, useEffect } from "react";

export const ReactUseEffect = () => {
  const [count, setCount] = useState(0)
  const [input, setInput] = useState("")
  // const [date, setDate] = useState(0);
  
  useEffect(() => {
    document.title = `Count : ${count}`
  }, [count])
  
  useEffect(() => {
    // console.log('Mahadev')
    // console.log(count)
    // console.log(date)
    console.log(input)
    // setInterval(() => {
    //   let updatedDate = new Date();
    //   updatedDate = updatedDate.toLocaleTimeString();
    //   setDate(updatedDate);
    // }, 1000);
  }, [
    {
      /*count*/
    },
    // date
    input
  ]);

  return (
    <>
      <div className="w-full h-screen bg-slate-950 text-white flex flex-col gap-8 pt-4">
        <h1 className="text-center text-white text-5xl">useEffect Example</h1>
        <span className="text-center text-6xl font-bold text-yellow-300">Count : {count}</span>
        <button className="bg-green-500 py-4 px-8 text-2xl rounded-xl w-fit cursor-pointer mx-auto" onClick={() => setCount(count + 1)}>Increment</button>
        <span className="text-sky-500 font-bold text-center text-3xl">Name : {input}</span>
        <input type="text" className="w-75 h-15  bg-gray-100 rounded-[2px] mx-auto text-gray-900 text-2xl p-4 border-none" value={input} onChange={(e) => setInput(e.target.value)} />
        {/* <span className="text-center text-6xl font-bold text-red-600">
          {date}
          {count}
        </span> */}
        {/* <span className="w-34 h-4 border-1 border-yellow-500 bg-yellow-600 rounded-xl mx-auto"></span> */}
      </div>
    </>
  );
};
