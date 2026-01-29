import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

function PlaceOrder() {
  const { getTotalCartAmount } = useContext(StoreContext);
  return (
    <div className="">
      <form className="flex max-[750px]:flex-col max-[750px]:items-center items-start justify-between gap-12 mt-20">
        <div className="placeOrderLeft">
          <p className="title text-2xl mb-5 font-semibold mb-">
            Delivery Information
          </p>
          <div className="multiFields flex gap-2.5">
            <input
              className="w-full max-[750px]:p-1 p-2.5 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
              type="text"
              placeholder="First name"
            />
            <input
              className="w-full  max-[750px]:p-1  p-2.5 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
              type="text"
              placeholder="Last name"
            />
          </div>
          <input
            className="w-full  max-[750px]:p-1 p-2.5 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
            type="email"
            placeholder="Enter email"
          />
          <input
            className="w-full p-2.5 max-[750px]:p-1 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
            type="text"
            placeholder="Street"
          />
          <div className="multiFields flex gap-2.5">
            <input
              className="w-full p-2.5 max-[750px]:p-1 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
              type="text"
              placeholder="City"
            />
            <input
              className="w-full p-2.5 max-[750px]:p-1 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
              type="text"
              placeholder="State"
            />
          </div>
          <div className="multiFields flex gap-2.5">
            <input
              className="w-full p-2.5 max-[750px]:p-1 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
              type="text"
              placeholder="Zip code"
            />
            <input
              className="w-full p-2.5  max-[750px]:p-1 mb-2.5 border border-[#c5c5c5] rounded outline-orange-500"
              type="text"
              placeholder="Country"
            />
          </div>
          <input
            className="w-full p-2.5 mb-2.5 max-[750px]:p-1 border border-[#c5c5c5] rounded outline-orange-500"
            type="text"
            placeholder="Phone"
          />
        </div>
        <div className="placeOrderRight max-[750px]:w-full  ">
          <div className="cartTotal flex-1 min-w-[30vw] flex flex-col gap-5 ">
            <h2 className="text-2xl font-semibold">Cart Totals</h2>
            <div>
              <div className="cartTotalDetails flex justify-between text-[#555] ">
                <p>Subtotal</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr className="h-px bg-[#e2e2e2] my-2.5 border-none" />
              <div className="cartTotalDetails flex justify-between text-[#555]  ">
                <p>Delivery fee</p>
                <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
              </div>
              <hr className="h-px bg-[#e2e2e2] my-2.5 border-none" />
              <div className="cartTotalDetails flex justify-between text-[#555]  ">
                <b>Total</b>
                <br />
                <b>
                  ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
                </b>
              </div>
              <button
                onClick={() => {
                  navigate("/order");
                }}
                className="bg-orange-500 mt-6  py-1.5 px-3 cursor-pointer active:scale-95 transition-all duration-100 rounded  text-white"
              >
                Proceed to pay
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PlaceOrder;
