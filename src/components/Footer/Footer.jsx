import React from "react";
import { assets } from "../../assets/frontend_assets/assets";

function Footer() {
  return (
    <div id="footerSection" className="text-[#d9d9d9] sticky max-[1050px]:pt-10 mt-20 bg-[#323232]  flex px-[8vw] flex-col items-center gap-5 pt-20" >
      <div className="footerContent max-[1050px]:flex max-[1050px]:flex-col  max-[1050px]:text-sm max-[750px]:text-[12px] w-full grid grid-cols-[2fr_1fr_1fr]  gap-5">
        <div className="footerLeft">
          <img className="mb-3 max-[1050px]:w-35 max-[750px]:w-25 " src={assets.logo} alt="" />
          <p className="max-w-[70%] max-[1050px]:max-w-full  " >
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Obcaecati
            voluptatem voluptates autem deleniti laudantium culpa placeat
            nostrum libero! Doloribus, autem.
          </p>
          <div className="socialIcons  max-[1050px]:w-8 max-[750px]:w-6 flex gap-2 mt-3 ">
            <img src={assets.facebook_icon} alt="facebookIcon" />
            <img src={assets.twitter_icon} alt="twitterIcon" />
            <img src={assets.linkedin_icon} alt="linkedInIcon" />
          </div>
        </div>
        <div className="footerCenter">
          <h2 className="text-xl max-[1050px]:text-lg max-[750px]:text-[16px]  text-white font-semibold" >Company</h2>
          <ul className="mt-3 max-[1050px]:text-sm max-[750px]:text-[12px]  " >
            <li className="cursor-pointer" >Home</li>
            <li className="cursor-pointer" >About us</li>
            <li className="cursor-pointer" >Delivery</li>
            <li className="cursor-pointer" >Privacy policy</li>
          </ul>
        </div>
        <div className="footerRight">
            <h2 className="text-xl text-white font-semibold max-[1050px]:text-lg max-[750px]:text-[16px]  " >GET IN TOUCH</h2>
            <ul className="mt-3" >
                <li className="cursor-pointer" >+0 123-456-789</li>
                <li className="cursor-pointer" >contact@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr className="h-0.5 my-5 w-full bg-gray-400 border-none" />
      <p className="max-[1050px]:text-[16px] max-[750px]:text-sm" >Copyright 2026 &copy; Tomato.com - All Right Reserved </p>
    </div>
  );
}

export default Footer;
