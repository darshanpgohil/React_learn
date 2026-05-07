import { useState } from "react";

export const Login = () => {
  const [user, setUser] = useState({
    email:"",
    password:"",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setUser((prev) => (({...prev, [name] : value})))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(user)
  }

  return (
    <>
      <div className="bg-gray-100 w-full min-h-screen text-black flex flex-col justify-center items-center p-6">
        <div className="h-auto w-[350px] bg-white text-black flex mt-10 rounded-xl shadow-lg">
          <form className="flex flex-col gap-3 p-4 w-full" onSubmit={handleSubmit}>
            <h1 className="text-5xl font-bold text-center">Login</h1>
            <label htmlFor="">Email : </label>
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              required
            />
            <label htmlFor="">Password : </label>
            <input
              type="password"
              placeholder="Enter password"
              name="password"
              value={user.password}
              onChange={handleChange}
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              required
            />
            <button className="bg-sky-600 hover:bg-sky-700 cursor-pointer border-none p-4 rounded-xl text-xl text-white">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
