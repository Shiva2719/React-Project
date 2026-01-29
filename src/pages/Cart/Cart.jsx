import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/frontend_assets/assets";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { food_list, cartItems, removeFromCart, getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate()
  return (
    <div className="mt-25">
      <div>
        <div className="grid items-center grid-cols-[1fr_1.5fr_1fr__1fr__1fr_0.5fr] text-gray-600">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr className="h-px bg-[#e2e2e2] border-none" />
        {food_list.map((elem, index) => {
          if (cartItems[elem._id] > 0) {
            return (
              <div>
                <div className="grid my-3 text-black grid-cols-[1fr_1.5fr_1fr__1fr__1fr_0.5fr]  items-center ">
                  <img className="w-15" src={elem.image} alt="" />
                  <p>{elem.name}</p>
                  <p>${elem.price}</p>
                  <p>{cartItems[elem._id]}</p>
                  <p>${elem.price * cartItems[elem._id]}</p>
                  <img
                    onClick={() => {
                      removeFromCart(elem._id);
                    }}
                    className="w-4"
                    src={assets.cross_icon}
                    alt=""
                  />
                </div>
                <hr className="h-px bg-[#e2e2e2] border-none" />
              </div>
            );
          }
        })}
      </div>
      <div className="cartBottom max-[750px]:flex max-[750px]:flex-col mt-20 flex gap-[12vw] justify-between ">
        <div className="cartTotal flex-1 flex flex-col gap-5 ">
          <h2>Cart Totals</h2>
          <div>
            <div className="cartTotalDetails flex justify-between text-[#555] ">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="h-px bg-[#e2e2e2] my-2.5 border-none" />
            <div className="cartTotalDetails flex justify-between text-[#555]  ">
              <p>Delivery fee</p>
              <p>${getTotalCartAmount()===0 ? 0: 2}</p>
            </div>
            <hr className="h-px bg-[#e2e2e2] my-2.5 border-none" />
            <div className="cartTotalDetails flex justify-between text-[#555]  ">
              <b>Total</b>
              <br />
              <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
            <button 
            onClick={() => {
              navigate("/order")
            }}
            className="bg-orange-500  py-1.5 px-3 cursor-pointer active:scale-95 transition-all duration-100 rounded mt-4 text-white" >Proceed to checkout</button>
          </div>
        </div>
        <div className="cartPromoCode max-[750px]:justify-start flex-1 ">
          <p className="text-[#555]" >If you have a promo code, Enter it here</p>
          <div className="cartPromoCodeInput mt-2.5 flex justify-between bg-[#eaeaea] rounded">
            <input className="outline-none px-3 py-1.5 " type="text" placeholder="promo code" />
            <button className="bg-black text-white min-w-25 px-3 py-1.5 rounded w-[8vw] font-semibold " >Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
