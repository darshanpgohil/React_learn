import { useState } from "react"

export const Registation = () => {
    const [fname, setFname] = useState("")
    const [lname, setLname] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState()
    
    return(
        <>
            <div className="bg-gray-100 w-full min-h-screen text-black flex flex-col justify-center items-center p-6">
                <div className="flex justify-center gap-10">
                    <p className="text-xl">Hello my name is : {fname + " " + lname}</p>
                    <p className="text-xl">My email address is : {email}</p>
                    <p className="text-xl">and my phone number is : {phone} </p>
                </div>
                <div className="h-auto w-[350px] bg-white text-black flex mt-10 rounded-xl shadow-lg">
                    <form className="flex flex-col gap-3 p-4 w-full">
                        <h1 className="text-5xl font-bold">Sign Up</h1>
                        <span className="text-xl">please fill in this form to create an account</span>
                        <label htmlFor="">First Name : </label>
                        <input type="text" placeholder="Enter First Name" className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl" value={fname} onChange={(e) => setFname(e.target.value)}/>
                        <label htmlFor="">Last Name : </label>
                        <input type="text" placeholder="Enter Last Name" className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl" value={lname} onChange={(e) => setLname(e.target.value)}/>
                        <label htmlFor="">Email : </label>
                        <input type="email" placeholder="Enter Email" className=" p-3 border-none bg-gray-100 rounded-[2px] text-xl" value={email} onChange={(e) => setEmail(e.target.value)}/>
                        <label htmlFor="">Password : </label>
                        <input type="password" placeholder="Enter Password" className="p-3 border-none bg-gray-100 rounded-[2px] text-xl"/>
                        <label htmlFor="">Phone : </label>
                        <input type="number" placeholder="Enter Phone" className="p-3 border-none bg-gray-100 rounded-[2px] text-xl" value={phone} onChange={(e) => setPhone(e.target.value)}/>
                        <p className="text-2xl mt-5">By creating an account you agree to our <a href="#" className="text-2xl text-sky-500">Terms & Policy</a></p>
                        <button className="bg-sky-600 hover:bg-sky-700 cursor-pointer border-none p-4 rounded-xl text-xl text-white">Sign up</button>
                    </form>
                </div>
            </div>
        </>
    )
}