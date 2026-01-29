import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Footer from "./components/Footer/Footer";
import LocomotiveScroll from 'locomotive-scroll';
import LoginPopup from "./components/LoginPopup/LoginPopup";
function App() {
  const locomotiveScroll = new LocomotiveScroll()
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div>
      {
        showLogin ? <LoginPopup setShowLogin={setShowLogin} />  : ""
      }
      <div className="w-[80%] mx-auto">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
