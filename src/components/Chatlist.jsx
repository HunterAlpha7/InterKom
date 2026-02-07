import React from 'react'
import useravatar from "../../public/assets/user1.jpeg";
import { RiMore2Fill } from "react-icons/ri";

const Chatlist = () => {
  return (
    <section className="relative hidden lg:flex flex-col item-start justify-start bg-white h-100[] w-[100%] md:w-[600px]">
      <header className="flex items-center justify-between">
        <main>
          <img src="{useravatar}" alt="" className="w-[44px] h-[44px]" />
          <span>
            <h3> {"Chatfrik User"}</h3>
            <p> {"@Chatfrik User"}</p>
          </span>
        </main>
        <button>
          <RiMore2Fill />
        </button>
      </header>
    </section>
  )
}

export default Chatlist
