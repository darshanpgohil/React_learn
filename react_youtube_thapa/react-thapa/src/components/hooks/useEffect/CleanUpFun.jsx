import { useEffect,useState } from "react";

export const CleanUpFun = () => {

  const [count,setCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
        setCount((prev) => prev + 1)
    },1000)

    return () => clearInterval(timer)
  },[])

  return (
    <>
      <div className="w-full h-screen bg-slate-950 text-white flex flex-col gap-2 justify-center text-center">
        <h1 className="text-center text-white text-6xl">My Subscriber on Youtube</h1>
        <span className="text-[150px]">{count}</span>
        <h1 className="text-6xl font-bold">Subscribers</h1>
        <h1 className="text-6xl font-bold">Realtime Counter</h1>
      </div>
    </>
  );
};
