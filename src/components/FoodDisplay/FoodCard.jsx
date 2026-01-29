import React, { useContext, useState } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../context/StoreContext";

function FoodCard({ name, image, category, id, price, description }) {
  // const [itemCount, setItemCount] = useState(0);
  const {cartItems, setCartItems, addToCart, removeFromCart} = useContext(StoreContext)
  return (
    <div className="shadow-[0px_0px_10px_#00000015]">
      <div className="relative">
        <img className="w-full rounded-t-lg" src={image} alt="" />
        {!cartItems[id] ? (
          <img
            className="absolute w-10 cursor-pointer active:scale-95 bottom-2 right-2"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt=""
          />
        ) : (
          <div className="flex gap-2 absolute bottom-2 right-2 px-2 py-1 bg-white rounded-lg items-center">
            <img
              className="w-7 cursor-pointer active:scale-95"
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt=""
            />
            <p className="font-semibold" >{cartItems[id]}</p>
            <img
              className="w-7 cursor-pointer active:scale-95"
              onClick={() => addToCart(id )}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="px-2 py-1">
        <div className="flex justify-between mb-2.5  items-center">
          <p className="text-xl font-semibold">{name}</p>
          <img className="w-18" src={assets.rating_starts} alt="" />
        </div>
        <p className="text-sm text-[#676767] leading-tight mb-2.5 ">
          {description}
        </p>
        <p className="text-xl text-orange-400 font-semibold ">${price}</p>
      </div>
    </div>
  );
}

export default FoodCard;
