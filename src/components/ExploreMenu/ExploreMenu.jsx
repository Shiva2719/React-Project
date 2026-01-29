import React from "react";
import { menu_list } from "../../assets/frontend_assets/assets";

function ExploreMenu({ category, setCategory }) {
  return (
    <div id="exploreMenuSection" className="flex flex-col gap-5">
      <h1 className="text-[#262626] max-[1050px]:text-xl font-semibold text-[2vw]">
        Explore our menu
      </h1>
      <p className="max-w-[60%] max-[1050px]:text-sm max-[1050px]:max-w-full text-[#808080]">
        Choose from a diverse menu featuring a delectable array of dishes. Our
        mission is to satisfy your cravings and elevate your dining experience,
        one delicious meal at a time.
      </p>
      <div className="flex gap-6 [scrollbar-width:none]  justify-between overflow-x-scroll items-center my-5 text-center ">
        {menu_list.map((elem, idx) => {
          return (
            <div
              onClick={() =>
                setCategory((prev) =>
                  prev === elem.menu_name ? "All" : elem.menu_name,
                )
              }
              key={idx}
              className="shrink-0"
            >
              <img
                className={`w-[8vw] min-w-20 cursor-pointer border-4 rounded-full transition-all .3
    ${category === elem.menu_name ? "border-orange-500 scale-95" : "border-transparent"}
  `}
                src={elem.menu_image}
                alt=""
              />
              <p className="text-[1.2vw] max-[1050px]:text-sm mt-2 text-[#747474]">
                {" "}
                {elem.menu_name}
              </p>
            </div>
          );
        })}
      </div>
      <hr className="my-2.5 h-0.5 bg-[#e2e2e2]" />
    </div>
  );
}

export default ExploreMenu;
