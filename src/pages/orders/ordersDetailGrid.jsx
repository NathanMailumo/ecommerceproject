import { Fragment } from "react";
import dayjs from "dayjs";
import { Link } from "react-router";
import axios from "axios";

export function OrdersDetailGrid({ order, loadCart }) {
  // console.log(order.productId)

  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        const addItemToCart = async () => {
          try {
            await axios.post(
              "/api/cart-items",
              {
                productId: orderProduct.productId,
                quantity: 1,
              });

            await loadCart();
          } catch (error) {
            console.error(error);
          }
        };
        {/* console.log(orderProduct.productId) */}

        return (
          <Fragment key={orderProduct.productId}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">{orderProduct.name}</div>
              <div className="product-delivery-date">
                Arriving on:
                {dayjs(orderProduct.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D",
                )}
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>
              <button
                className="buy-again-button button-primary"
                onClick={addItemToCart}
              >
                <img
                  className="buy-again-icon"
                  src="images/icons/buy-again.png"
                />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to={`/tracking/${order.id}/${orderProduct.product.id}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
