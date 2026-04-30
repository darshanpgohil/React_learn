import { FaAngleRight } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";

export const ToDo = () => {
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState([]);
  const [dateTime, setDateTime] = useState("");

  const handleInput = (value) => {
    // console.log(value)
    setInputValue(value);
  };

  const handleSubmitBtn = (e) => {
    e.preventDefault();

    if (!inputValue) return;

    if (task.includes(inputValue)) return;

    setTask((prev) => [...prev, inputValue]);

    // console.log(task);

    setInputValue("");
  };

  // console.log("Mahadev");

  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();

      const formattedDate = date.toLocaleDateString();

      const formattedTime = date.toLocaleTimeString();

      setDateTime(`${formattedDate} - ${formattedTime}`);
    }, 1000);

    return () => clearInterval(interval)
  }, []);

  const handleDeleteTodo = (value) => {
    // console.log(task)
    // console.log(value)

    const updatedTask = task.filter((curElem) => {
      return curElem !== value
    })

    setTask(updatedTask)
  }

  const handleClearAll = () => {
    setTask([])
  }

  return (
    <>
      {/* <div className="w-full max-h-screen bg-sky-300 p-4 flex flex-col gap-7 justify-center align-center">
                <h1>Todo List</h1>
                <p>28/4/2026 - 11:18 AM</p>
                <div className="flex">
                    <input type="text" className="bg-[#ccc] p-6 w-80 rounded-l-xl" />
                    <button className="bg-blue-500 text-white text-2xl p-5 rounded-r-xl">Add Task</button>
                </div>
                <div className="bg-[#eedddd] mt-15 w-90 p-4 rounded-xl flex justify-between">
                    <p>Orange</p>
                    <span className="w-12 h-12 bg-white text-green-500 font-bold rounded-full m-auto"><FaAngleRight className="text-3xl" /></span>
                    <span className="w-12 h-12 bg-white text-red-700 font-bold rounded-full m-auto"><MdDeleteForever className="text-3xl"></MdDeleteForever></span>
                </div>
            </div> */}

      <section className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-6">
          <header>
            <h1 className="text-center">Todo List</h1>
            <h2 className="text-center font-bold text-xl">{dateTime}</h2>
          </header>
          <section className="flex justify-center items-center">
            <form onSubmit={(e) => handleSubmitBtn(e)} className="flex gap-2">
              <div>
                <input
                  type="text"
                  autoComplete={"off"}
                  value={inputValue}
                  onChange={(e) => handleInput(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-2xl"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-3 rounded-xl transition text-nowrap text-xl cursor-pointer"
                >
                  Add Task
                </button>
              </div>
            </form>
          </section>
          <section>
            <ul className="space-y-3">
              {task.map((curElem, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-xl hover:shadow-md transition"
                >
                  <span className="text-gray-700">{curElem}</span>
                  <div className="flex items-center gap-3">
                    <button className="w-9 h-9 flex items-center justify-center bg-green-100 hover:bg-green-200 text-green-600 rounded-full transition cursor-pointer">
                      <FaCheck></FaCheck>
                    </button>
                    <button className="w-9 h-9 flex items-center justify-center bg-red-100 hover:bg-red-200 text-red-600 rounded-full transition cursor-pointer" onClick={() => handleDeleteTodo(curElem)}>
                      <MdDeleteForever></MdDeleteForever>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="text-center">
            <button className="bg-red-500 hover:bg-red-700 text-white font-semibold py-4 px-8 text-xl rounded-xl cursor-pointer" onClick={handleClearAll}>Clear all</button>
          </section>
        </div>
      </section>
    </>
  );
};
