import { useState } from "react";

export const Contact = () => {

  const [contactForm, setContactForm] = useState({
    username: "",
    email: "",
    message: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setContactForm((prevs) => ({...prevs, [name]:value}))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(contactForm)
  }

  return (
    <>
      <div className="bg-gray-100 w-full min-h-screen text-black flex flex-col justify-center items-center p-6">
        <div className="h-auto w-[350px] bg-white text-black flex mt-10 rounded-xl shadow-lg">
          <form className="flex flex-col gap-3 p-4 w-full" onSubmit={handleSubmit}>
            <h1 className="text-5xl font-bold text-center">Contact Form</h1>
            <label htmlFor="">Username : </label>
            <input
              type="text"
              placeholder="Enter Username"
              name="username"
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              required
              value={contactForm.username}
              onChange={handleChange}
            />
            <label htmlFor="">Email : </label>
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              required
              value={contactForm.email}
              onChange={handleChange}
            />
            <label htmlFor="">Message : </label>
            <textarea name="message" id="" cols="5" rows="5" className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl" placeholder="Enter any kind of message..." value={contactForm.message} onChange={handleChange}></textarea>
            <button className="bg-sky-400 hover:bg-sky-700 cursor-pointer border-none p-4 rounded-xl text-xl text-white">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
