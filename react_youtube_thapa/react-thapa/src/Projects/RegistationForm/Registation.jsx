import { useState } from "react";

export const Registation = () => {
//   const [fname, setFname] = useState("");
//   const [lname, setLname] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState();
//   const [phone, setPhone] = useState();

const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
})

  const handleChange = (e) => {
    // setFname(e.target.value)
    // setLname(e.target.value)
    // setEmail(e.target.value)
    // setPassword(e.target.value)
    // setPhone(e.target.value)

    const { name, value } = e.target;

    // switch (name) {
    //   case "firstName":
    //     setFname(value);
    //     break;
    //   case "lastName":
    //     setLname(value);
    //     break;
    //   case "email":
    //     setEmail(value);
    //     break;
    //   case "password":
    //     setPassword(value);
    //     break;
    //   case "phone":
    //     setPhone(value);
    //     break;
    // }

    setUser((prev) => ({...prev, [name] : value}))
  };

  const handleSubmit = (e) => {
    e.preventDefault()

    // const FormData = {
    //     fname,
    //     lname,
    //     email,
    //     password,
    //     phone
    // }

    // const FormData = {
    //     firstName,
    //     lastName,
    //     email,
    //     password,
    //     phone
    // }

    // console.log(FormData)

    console.log(user)
  }

  return (
    <>
      <div className="bg-gray-100 w-full min-h-screen text-black flex flex-col justify-center items-center p-6">
        <div className="flex justify-center gap-10">
          <p className="text-xl">
            Hello my name is :{" "}
            <span className="text-sky-500">{user.firstName + " " + user.lastName}</span>
          </p>
          <p className="text-xl">
            My email address is : <span className="text-sky-500">{user.email}</span>
          </p>
          <p className="text-xl">
            and my phone number is :{" "}
            <span className="text-sky-500">{user.phone}</span>{" "}
          </p>
        </div>
        <div className="h-auto w-[350px] bg-white text-black flex mt-10 rounded-xl shadow-lg">
          <form className="flex flex-col gap-3 p-4 w-full" onSubmit={handleSubmit}>
            <h1 className="text-5xl font-bold">Sign Up</h1>
            <span className="text-xl">
              please fill in this form to create an account
            </span>
            <label htmlFor="">First Name : </label>
            <input
              type="text"
              placeholder="Enter First Name"
              name="firstName"
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              value={user.firstName}
              onChange={handleChange}
              required
            />
            <label htmlFor="">Last Name : </label>
            <input
              type="text"
              placeholder="Enter Last Name"
              name="lastName"
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              value={user.lastName}
              onChange={handleChange}
              required
            />
            <label htmlFor="">Email : </label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              value={user.email}
              onChange={handleChange}
              required
            />
            <label htmlFor="">Password : </label>
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              className="p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              required
              value={user.password}
              onChange={handleChange}
            />
            <label htmlFor="">Phone : </label>
            <input
              type="number"
              placeholder="Enter Phone"
              name="phone"
              className="p-3 border-none bg-gray-100 rounded-[2px] text-xl"
              value={user.phone}
              onChange={handleChange}
              required
            />
            <p className="text-2xl mt-5">
              By creating an account you agree to our{" "}
              <a href="#" className="text-2xl text-sky-500">
                Terms & Policy
              </a>
            </p>
            <button className="bg-sky-600 hover:bg-sky-700 cursor-pointer border-none p-4 rounded-xl text-xl text-white">
              Sign up
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
