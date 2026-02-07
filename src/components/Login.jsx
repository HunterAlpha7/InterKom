import React , {useState} from 'react'
import { FaUserPlus } from 'react-icons/fa'
import { FaSignInAlt } from 'react-icons/fa'

const login = () => {
  const [userData, setUserData] = useState({ fullName: "", email: "", password: "" });
    const handleChangeUserData = (e) => {
      const { name, value } = e.target;
      setUserData((prevState) => ({ ...prevState, [name]: value }));
  
      
    }
    const handleAuth = async () => {
      try {
        alert("Login successful");
      } catch (error) {
        console.log(error);
      }
    };
  return (
    <section className="flex flex-col justify-center items-center h-[100vh] background-image">
      <div className="bg-white shadow-lg p-5 rounded-xl h-[27rem] w-[20rem] flex flex-col justify-center items-center">
        <div className="mb-10">
          <h1 className="text-center text-[28px] font-bold">Sign In</h1>
          <p className="text-center text-sm text-gray-400">Welcome back, Login to continue</p>
        </div>
        <div className="w-full">

          <input type="email" name="email" className="border border-green-200 w-full p-2 reounded-md bg-[#01aa851D] text-[#004939F3] mb-3 font-medium outline-none placeholder:text-[#00493958]" placeholder="E-Mail" />
          <input type="password" name="password" onChange={handleAuth} className="border border-green-200 w-full p-2 reounded-md bg-[#01aa851D] text-[#004939F3] mb-3 font-medium outline-none placeholder:text-[#00493958]" placeholder="Min. 8 letter" />
        </div>
        <div className="w-full">
          <button className="bg-[#01aa82] text-white font-bold w-full p-2 rounded-md flex items-center gap-2 justify-center">Login <FaSignInAlt /></button>
        </div>
        <div className="mt-5 text-center text-gray-400 text-sm"><button>Don't have an acount yet? Sign Up</button></div>
      </div>
    </section>
  )
}

export default login
