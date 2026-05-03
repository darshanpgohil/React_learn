import { useState } from "react";

export const TodoForm = ({ onHandleForm }) => {
  const [inputValue, setInputValue] = useState({});

  const handleInput = (value) => {
    // console.log(value)
    setInputValue({ id:value, content:value, checked:false });
  };

  const handleSubmitBtn = (event) => {
    event.preventDefault()
    onHandleForm(inputValue)
    setInputValue({ id:"", content:"", checked:false })
  }

  return (
    <>
      <section className="flex justify-center items-center">
        <form onSubmit={handleSubmitBtn} className="flex gap-2">
          <div>
            <input
              type="text"
              autoComplete={"off"}
              value={inputValue.content}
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
    </>
  );
};
