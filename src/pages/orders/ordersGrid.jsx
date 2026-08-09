import { OrdersDetailGrid } from "./ordersDetailGrid.jsx";
import {OrdersHeader} from "./ordersHeader.jsx";
import { Fragment } from "react";
import { Orders } from "./orders.jsx";

export function OrdersGrid({ orders, loadCart }) {
  return (
      <div className="orders-grid">
        {orders.map((order) => {
          return (
            <div key={order.id} className="order-container">
              <OrdersHeader order={order} />

              <OrdersDetailGrid order={order} loadCart = {loadCart} />
            </div>
          );
        })}
      </div>
  );
}
