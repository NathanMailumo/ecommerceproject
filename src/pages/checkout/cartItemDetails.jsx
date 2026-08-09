import { useState } from "react";
import { formatMoney } from "../../utils/money.js";
import axios from "axios";

export function CartItemDetails({ cartItem, loadCart }) {
  const [updateQuantity, setUpdateQuantity] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const updateQuantityClick = async function () {
    if (updateQuantity === true) {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity),
      });
      await loadCart();
    }
    setUpdateQuantity(!updateQuantity);
  };
  const updateQuantityChange = function (event) {
    setQuantity(event.target.value);
    // console.log(event.target.value)
  };

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:{" "}
            {updateQuantity ? (
              <input
                type="text"
                className="quantity-input"
                value={quantity}
                onChange={updateQuantityChange}
                onKeyDown = {(event)=>{
                    if(event.key === 'Enter'){
                        updateQuantityClick();
                    }else if(event.key === 'Escape'){
                        setQuantity(cartItem.quantity);
                        setUpdateQuantity(false);
                    }
                }}
              />
            ) : (
              <span className="quantity-label">{cartItem.quantity}</span>
            )}
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantityClick}
            value={quantity}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
