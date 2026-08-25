import React from 'react'
import useravatar from "../../public/assets/user1.jpeg";
import { RiMore2Fill } from "react-icons/ri";
import SearchModal from "./SearchModal";

const Chatlist = () => {
  return (
    <section className="relative hidden lg:flex flex-col item-start justify-start bg-white h-100[] w-[100%] md:w-[600px]">
      <header className="flex items-center justify-between w-[100%] lg:border-b border-b-1 border-[#ffffffb9] p-4 sticky md:static top-0 z-[100]">
        <main className="flex items-center gap-3">
          <img src="{useravatar}" alt="" className="w-[44px] h-[44px] object-cover rounded-full" />
          <span>
            <h3 className="p-0 font-semibold text-[#2a3d39] md: text-[17px]"> {"Chatfrik User"}</h3>
            <p className="p-0 font-light text-[#2A3D39] text-[15px]"> {"@Chatfrik User"}</p>
          </span>
        </main>
        <button className="bg-[3D9F2ED] w-[35px] h-[35px] p-2 flex items-center justify-center rounded-lg ">
          <RiMore2Fill  color="#01AA85" className="w-[28px] h-[28px]" />
        </button>
      </header>
      <div>
        <header>
          <h3>Messages {0}</h3>
          <SearchModal/>
        </header>
      </div>
    </section>
  )
}

export default Chatlist
