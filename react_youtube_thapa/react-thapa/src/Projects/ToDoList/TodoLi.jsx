import { FaCheck } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export const TodoLi = ({ ind, curElem, checked, onHandleDeleteTodo, onHandleCheckedTodo }) => {

  return (
    <>
      <li
        key={ind}
        className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-xl hover:shadow-md transition"
      >
        <span className={`text-gray-700 ${checked ? "line-through" : "no-underline"}`} >{curElem}</span>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 flex items-center justify-center bg-green-100 hover:bg-green-200 text-green-600 rounded-full transition cursor-pointer" onClick={() => onHandleCheckedTodo(curElem)} >
            <FaCheck></FaCheck>
          </button>
          <button
            className="w-9 h-9 flex items-center justify-center bg-red-100 hover:bg-red-200 text-red-600 rounded-full transition cursor-pointer"
            onClick={() => onHandleDeleteTodo(curElem)}
          >
            <MdDeleteForever></MdDeleteForever>
          </button>
        </div>
      </li>
    </>
  );
};
