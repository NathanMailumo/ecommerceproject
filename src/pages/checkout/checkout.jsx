import "./checkout.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { CheckoutHeader } from "./checkout-header";
import { OrderSummary } from "./orderSummary.jsx";
import { PaymentSummary } from "./paymentSummary.jsx";

export function CheckOut({ cart, loadCart }) {
  window.axios = axios;

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchCheckoutData = async () => {
      const DeliveryData = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime",
      );
      setDeliveryOptions(DeliveryData.data);
    };
    fetchCheckoutData();
  }, []);

  useEffect(() => {
    const fetchPaymentSummary = async () => {
      const PaymentData = await axios.get("/api/payment-summary");
      setPaymentSummary(PaymentData.data);
    };
    fetchPaymentSummary();
  }, [cart]);

  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="./images/favicons/checkout-favicon.png"
      />
      <title>Checkout</title>

      <CheckoutHeader />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />

          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
    </>
  );
}
