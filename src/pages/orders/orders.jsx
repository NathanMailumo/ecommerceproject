import { Header } from "../../components/header.jsx";
import { OrdersGrid } from "./ordersGrid.jsx";
import axios from "axios";
import { useEffect, useState, Fragment } from "react";
import "./orders.css";

export function Orders({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrdersData = async()=> {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    fetchOrdersData();
  }, []);
  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="./images/favicons/orders-favicon.png"
      />
      <title>Orders</title>
      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart = {loadCart}/>
      </div>
    </>
  );
}
