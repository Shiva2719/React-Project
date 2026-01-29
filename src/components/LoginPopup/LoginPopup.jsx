import React, { useState } from "react";
import { assets } from "../../assets/frontend_assets/assets";

function LoginPopup({ setShowLogin }) {
  const [currState, setCurrState] = useState("SignUp");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000090]">
      <form className="self-center w-[23vw] max-w-100 bg-white flex flex-col gap-6 px-6 rounded-md text-sm py-5 text-[#808080]">

        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-black">{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt="close"
            className="cursor-pointer w-4"
          />
        </div>

        <div className="flex flex-col gap-4">   
          {currState !== "Login" && (
            <input className="focus:outline-none border border-black px-2 py-1 rounded " type="text" placeholder="Your name" required />
          )}
          <input className="focus:outline-none border border-black px-2 py-1 rounded" type="email" placeholder="Your email" required />
          <input className="focus:outline-none border border-black px-2 py-1 rounded" type="password" placeholder="Password" required />
        </div>

        <button className="bg-orange-500 text-white py-2 rounded">
          {currState === "SignUp" ? "Create Account" : "Login"}
        </button>

        <div className="flex items-start gap-2">
          <input className="mt-2" type="checkbox" required />
          <p>
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>

        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span
              className="text-orange-500 cursor-pointer font-medium"
              onClick={() => setCurrState("SignUp")}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?
            <span
              className="text-orange-500 cursor-pointer font-medium"
              onClick={() => setCurrState("Login")}
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
}

export default LoginPopup;
