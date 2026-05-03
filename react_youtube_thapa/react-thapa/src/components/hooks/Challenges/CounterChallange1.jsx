import { useState } from "react";

export const CounterChallange1 = () => {
  const [inputVal, setInputVal] = useState();
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    if (inputVal) {
      setCount(() => count + inputVal);
    } else {
      setCount(() => count + 1);
    }

    // setCount(() => count + inputVal)
  };

  const handleDecrement = () => {
    setCount(count - inputVal);
  };

  const handleReset = () => {
    setCount(0);
    setInputVal(0)
  };

  return (
    <>
      <div className="w-full h-screen bg-sky-100 flex justify-center items-center">
        <div className="w-[900px] h-[350px] bg-white rounded-xl flex flex-col gap-10 shadow-lg p-6">
          <h1 className="text-center">useState Counter Challange</h1>

          <div className="flex items-center gap-3 px-12 text-xl">
            <p className="text-3xl font-bold">Count :</p>
            <span className="text-sky-500 font-bold text-4xl">{count}</span>
          </div>

          <div className="flex items-center gap-3 px-12 text-xl">
            <span className="text-3xl">Step : </span>
            <input
              type="number"
              value={inputVal}
              onChange={(e) => setInputVal(Number(e.target.value))}
              className="text-2xl text-sky-400 p-4 w-100 border-1 border-slate-600 rounded-xl"
            />
          </div>

          <div className="flex w-full gap-6 justify-around mt-10 mb-10">
            <button
              className="bg-sky-600 hover:bg-sky-700 text-white p-4 rounded-xl text-2xl w-100 cursor-pointer"
              onClick={() => handleIncrement()}
              disabled={count >= 100}
            >
              Increment
            </button>

            <button
              className="bg-sky-600 hover:bg-sky-700 text-white p-4 rounded-xl text-2xl w-100 cursor-pointer"
              onClick={() => handleDecrement()}
              disabled={count <= 0}
            >
              Decrement
            </button>
            <button
              className="bg-sky-600 hover:bg-sky-700 text-white p-4 rounded-xl text-2xl w-100 cursor-pointer"
              onClick={() => handleReset()}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
