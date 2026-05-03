import { useState } from "react";
export const ShortCircite = () => {
  const [isClick, setIsClick] = useState(false);
  const [userClick, setUserClick] = useState("");

  const handleLogInClick = () => {
    setIsClick(!isClick);
  };

  const handleUserClick = () => {
    setUserClick("Mahadev Darshan");
  };

  const handleClearClick = () => {
    setUserClick("");
  };

  return (
    <>
      <section>
        <h1>Welcome Short Circite World</h1>
        {isClick && <p>Log in Successfully</p>}

        {userClick ? <p>{userClick}</p> : <p>Please Login</p>}
        <div>
          <button
            onClick={handleLogInClick}
            className="bg-slate-950 text-white text-2xl border-2 border-t-amber-50 p-4 rounded-xl cursor-pointer"
          >
            log in
          </button>
          <button onClick={handleUserClick} className="bg-slate-950 text-white text-2xl border-2 border-t-amber-50 p-4 rounded-xl cursor-pointer">create user</button>
          <button onClick={handleClearClick} className="bg-slate-950 text-white text-2xl border-2 border-t-amber-50 p-4 rounded-xl cursor-pointer">clear</button>
        </div>
      </section>
    </>
  );
};
