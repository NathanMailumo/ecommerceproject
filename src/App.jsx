import { Homepage } from "./pages/home/homepage.jsx";
import { CheckOut } from "./pages/checkout/checkout.jsx";
import { Orders } from "./pages/orders/orders.jsx";
import { Tracking } from "./pages/tracking.jsx";
import { Routes, Route } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import { NotFound } from "./pages/notfound.jsx";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);


      const loadCart = async()=>{
      const response = await axios.get("/api/cart-items?expand=product")
      setCart(response.data);
    }

  useEffect(() => {

    loadCart();
  }, []);

  return (
    <>
      <Routes>
        <Route index element={<Homepage cart={cart} loadCart = {loadCart} />} />
        <Route path="/checkout" element={<CheckOut cart={cart} loadCart = {loadCart}/>} />
        <Route path="/orders" element={<Orders cart={cart}  loadCart = {loadCart}/>} />
        <Route path="/tracking/:orderId/:productId" element={<Tracking cart={cart}/>} />
        <Route path="*" element={<NotFound cart={cart}/>} />
      </Routes>
    </>
  );
}

export default App;
