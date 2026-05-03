import { useEffect, useState } from "react";
import { TodoForm } from "./TodoForm";
import { TodoLi } from "./TodoLi";
import { TodoDate } from "./TodoDate";
import { getLocalStorageData, setLocalStorageData } from "./TodoLocalStorage"

export const ToDo = () => {
  
  const [task, setTask] = useState(() => getLocalStorageData());

  const handleSubmitBtn = (inputValue) => {
    // e.preventDefault();
    const { id, content, checked } = inputValue

    // if (!inputValue) return;
    if (!content) return;

    // if (task.includes(inputValue)) return;
    const findValue = task.find((curElem) => curElem.content === content)

    if(findValue) return

    // setTask((prev) => [...prev, inputValue]);
    setTask((prev) => [...prev, { id:id, content:content, checked:checked }]);

    // console.log(task);

    // setInputValue("");
  };

  setLocalStorageData(task)

  // console.log("Mahadev");


  const handleDeleteTodo = (value) => {
    // console.log(task)
    // console.log(value)

    const updatedTask = task.filter((curElem) => {
      return curElem.content !== value 
    })

    setTask(updatedTask)
  }

  const handleClearAll = () => {
    setTask([])
  }

  const handleCheckedTodo = (val) => {
    const updateChecked = task.map((curEl) => {
      if(curEl.content === val)
      {
        return { ...curEl, checked:!curEl.checked }
      }
      else{
        return curEl
      }
  }) 

    setTask(updateChecked)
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

      <section className="min-h-screen bg-linear-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-6">
          <header>
            <h1 className="text-center">Todo List</h1>
            <TodoDate></TodoDate>
          </header>
          <TodoForm onHandleForm={handleSubmitBtn}></TodoForm>
          <section>
            <ul className="space-y-3">
              {task.map((curElem) => (
                <TodoLi key={curElem.id} curElem={curElem.content} checked={curElem.checked} onHandleDeleteTodo={handleDeleteTodo} onHandleCheckedTodo={handleCheckedTodo}></TodoLi>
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
