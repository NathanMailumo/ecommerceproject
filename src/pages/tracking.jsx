import { Header } from "../components/header";
import { Link, useParams } from "react-router";
import axios from "axios";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
// import {useParams} from "react-router";
import "./tracking.css";

export function Tracking({cart}) {
  const [order, setOrder] = useState(null);
  const {orderId, productId} = useParams();
  // console.log({orderId, productId});

  useEffect(()=> {
    const fetchTrackingData = async ()=>{
      const response = await axios.get(`/api/orders/${orderId}?expand=products`);
      setOrder(response.data);
      console.log(response.data);
    }
    fetchTrackingData();
  },[orderId])

  if(!order){
    return null
  }

  const orderProduct = order.products.find((p) => p.product.id === productId);

  const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs

  const timePassedMs = dayjs().valueOf() - order.orderTimeMs

  let deliveryProgress = (timePassedMs / totalDeliveryTimeMs) * 100



  if (deliveryProgress > 100) {
    deliveryProgress = 100
  }

  const isPreparing = deliveryProgress < 33;
  const isShipped = deliveryProgress >= 33 && deliveryProgress < 100;


  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="./images/favicons/tracking-favicon.png"
      />
      <title>Tracking</title>

      <Header cart = {cart}/>

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {deliveryProgress >= 100 ? "Delivered on" :"Arriving on"} {dayjs(order.estimatedDeliveryDate).format("dddd, MMMM D")}
          </div>

          <div className="product-info">
            {orderProduct.product.name}
          </div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img
            className="product-image"
            src={orderProduct.product.image}
          />

          <div className="progress-labels-container">
            <div className={isPreparing ? "progress-label current-status" : "progress-label"}>Preparing</div>
            <div className={isShipped ? "progress-label current-status" : "progress-label"}>Shipped</div>
            <div className="progress-label">Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${deliveryProgress}%` }}></div>
          </div>
        </div>
      </div>
    </>
  );
}
