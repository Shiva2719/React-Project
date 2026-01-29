import React, { useContext, useState } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import {Link} from "react-router-dom"
import { StoreContext } from "../../context/StoreContext";

function Navbar({setShowLogin}) {
  const [menu, setMenu] = useState("home");
  const {getTotalCartAmount} = useContext(StoreContext) 

  return (
    <div className="flex w-full  items-center justify-between py-5">
     <Link to="/" ><img className="w-37.5 max-[1050px]:w-33 max-[900px]:w-30 " src={assets.logo} alt="" /></Link>
      <ul className="flex items-center max-[750px]:hidden text-lg max-[1050px]:gap-5 max-[1050px]:text-[16px] max-[900px]:gap-3.5 max-[900px]:text-sm text-[#49557e] gap-5">
        <Link to="/"
          onClick={() => setMenu("home")}
          className={`${menu === "home" ? "border-black text-black" : "border-transparent"} pb-1 border-b-2 cursor-pointer hover:text-black transition-all duration-200`}
        >
          Home
        </Link>


        <a href="#exploreMenuSection"
          onClick={() => setMenu("menu")}
          className={`${menu === "menu" ? "border-black text-black" : "border-transparent"} pb-1 border-b-2 cursor-pointer hover:text-black transition-all duration-200`}
        >
          Menu
        </a>

        <a href="#appDownload"
          onClick={() => setMenu("mobile-app")}
          className={`${menu === "mobile-app" ? "border-black text-black" : "border-transparent"} pb-1 border-b-2 cursor-pointer hover:text-black transition-all duration-200`}
        >
          Mobile-App
        </a>

        <a href="#footerSection"
          onClick={() => setMenu("contact-us")}
          className={`${menu === "contact-us" ? "border-black text-black" : "border-transparent"} pb-1 border-b-2 cursor-pointer hover:text-black transition-all duration-200`}
        >
          Contact Us
        </a>
      </ul>

      <div className="flex gap-10 max-[1050px]:gap-5 max-[900px]:gap-5 items-center">
        <div>
          <img className="max-[1050px]:w-5.5 max-[900px]:w-4" src={assets.search_icon} alt="" />
        </div>
        <div className="relative">
          <Link to={"/cart"} ><img  className="max-[1050px]:w-5.5 max-[900px]:w-4 " src={assets.basket_icon} alt="" /></Link>
          {
            getTotalCartAmount()===0?"": <div className="h-2.5 max-[1050px]:w-3 max-[1050px]:h-3 w-2.5 max-[900px]:w-3 max-[900px]:h-3 absolute -top-2.5 -right-1 bg-orange-400 rounded-full"></div>
          }
        </div>
        <button 
        onClick={() => {
          setShowLogin(true)
        }}
        className="bg-transparent max-[1050px]:py-1 max-[1050px]:text-[14px] max-[1050px]:px-2 max-[900px]:text-[12px] max-[900px]:px-1.5 max-[900px]:py-1  text-lg px-4 py-1 rounded-full border-2 cursor-pointer transition-all duration-300 hover:bg-[#fff4f2] border-black">
          Sign in
        </button>
      </div>
    </div>
  );
}

export default Navbar;
