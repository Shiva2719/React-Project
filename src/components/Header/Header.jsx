import React from "react";
import { assets } from "../../assets/frontend_assets/assets"; 

function Header() {
  return (
    <div
      style={{ backgroundImage: `url(${assets.header_img})` }}
      className="h-[65vh] max-[1050px]:h-[40vh] max-[750px]:h-[30vh] relative rounded-lg bg-cover bg-center my-5 mx-auto  text-white p-8"
    >
        <div className="absolute bottom-5 max-[1050px]:text-[16px] max-[750px]:max-w-[65%] max-[1050px]:max-w-[45%]  "  >
      <h2 className="text-[4.5vw] leading-[5vw] text-wrap font-bold mb-4">Order your
        <br />
         favourite food here</h2>
      <p className="max-w-xl max-[750px]:hidden text-[1vw] mb-6">
        Choose from a diverse menu featuring a delectable array of dishes crafted
        with the finest ingredients and culinary expertise. Our mission is to
        satisfy your cravings and elevate your dining experience, one delicious
        meal at a time.
      </p>
      <button className="text-[#747474] max-[1050px]:px-2 max-[1050px]:py-1 max-[1050px]:tezx max-[1050px]:text-sm max-[750px]:px-1.5 max-[750px]:py-0.8 max-[750px]:text-[12px] text-[1vw] rounded-full px-6 py-2 cursor-pointer bg-white hover:bg-gray-200 transition">
        View menu
      </button>
      </div>
    </div>
  );
}

export default Header;
