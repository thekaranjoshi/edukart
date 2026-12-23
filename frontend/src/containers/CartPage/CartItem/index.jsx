import React from "react";
import "./style.css";

/**
 * @author
 * @function CartItem
 **/

const CartItem = (props) => {
  const { _id, name, price, img, qty } = props.cartItem;

  return (
    <div className="cartItemContainer">
      <div className="flexRow">
        <div className="cartProImgContainer">
          <img src={img} alt={""} />
        </div>
        <div className="cartItemDetails">
          <div>
            <p>{name}</p>
            <p>Rs. {price}</p>
          </div>
          <div>Delivery in 3 - 5 days</div>
        </div>
      </div>
      <div style={{ display: "flex", margin: "5px 0" }}>
        {/* quantity control */}
        <div className="quantityControl">
          <button type="button" aria-label="Less" disabled={qty <= 1} onClick={() => props.onQuantityDec(_id)}>
            -
          </button>
          <input value={qty} readOnly aria-label="Quantity" />
          <button type="button" aria-label="More" onClick={() => props.onQuantityInc(_id)}>
            +
          </button>
        </div>
        {props.onRemoveCartItem && (
          <button type="button" className="cartActionBtn" onClick={() => props.onRemoveCartItem(_id)}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

export default CartItem;
