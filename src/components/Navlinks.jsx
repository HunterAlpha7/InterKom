import React from 'react'
import logo from "../../public/assets/logo.jpg";
import { RiChatAiFill, RiChatAiLine, RiFolderUserLine, RiNotificationLine,RiFile4Line, RiBardLine, RiArrowDownSLine, RiArrowDownSFill, RiShutDownLine } from "react-icons/ri";

const Navlinks = () => {
  return (
    <section className="sticky lg:static top-0 flex items-center lg:items-start lg:justify-start h-[7vh] lg:h-[100vh] w-[100%] lg:w-[150px] py-8 lg: py-8 lg:py-0 bg-[#01AA85]">
      <main className="flex lg:flex-col items-center lg:gap-10 justify-between lg:px-0 w-[100%]">
        <div className="flex items-start justify-center lg:border-b border-b-1 border-[#ffffffb9] lg:w-[100%] p-4">
          <span className="flex items-center justify-center bg-white w-[57px] h-[48px] rounded-lg p-2">
            <img src={logo} className="w-[56px] h-[52px] object-contain bg-white rounded-lg p-2" alt="" />
          </span>
        </div>
        <ul className="flex lg:flex-col flex-row items-center gap-7 md:px-0 px-2 md:px-0">
          
          <li className="">
            <button className="lg:text-[28px] text-[-22px] cursor-pointer">
              <RiChatAiLine color="#ffffff" />
            </button>
          </li>
         
          <li className="">
            <button className="lg:text-[28px] text-[-22px] cursor-pointer">
              <RiFolderUserLine color="#ffffff" />
            </button>
          </li>
          
          <li className="">
            <button className="lg:text-[28px] text-[-22px] cursor-pointer">
              <RiNotificationLine color="#ffffff" />
            </button>
          </li>
          
          <li className="">
            <button className="lg:text-[28px] text-[-22px] cursor-pointer">
              <RiFile4Line color="#ffffff" />
            </button>
          </li>
          
          <li className="">
            <button className="lg:text-[28px] text-[-22px] cursor-pointer">
              <RiBardLine color="#ffffff" />
            </button>
          </li>

          <li className="">
            <button className="lg:text-[28px] text-[-22px] cursor-pointer">
              <RiShutDownLine color="#ffffff" />
            </button>
          </li>
        </ul>
        
        <button className="block lg:hidden lg:text-[28px] text-[-22px]">
          <RiArrowDownSFill color="#ffffff" />
        </button>
          
      </main>
    </section>
  );
};

export default Navlinks
