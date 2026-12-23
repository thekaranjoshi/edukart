import React from "react";
import { IoIosCart } from "react-icons/io";

/**
 * @author
 * @function Cart
 **/

const Cart = (props) => {
  return (
    <div className="cartIcon">
      <span className="cartBadge">{props.count}</span>
      <IoIosCart />
    </div>
  );
};

export default Cart;
