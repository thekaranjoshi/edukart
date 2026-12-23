import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import CartItem from "./CartItem";
import { addToCart, getCartItems, removeCartItem } from "../../actions";
import PriceDetails from "../../components/PriceDetails";
import { cartTotals } from "../../helpers/cartTotals";
import { IoIosCart } from "react-icons/io";

import "./style.css";
import { MaterialButton } from "../../components/MaterialUI";

/**
 * @author
 * @function CartPage
 **/

/*
Before Login
Add product to cart
save in localStorage
when try to checkout ask for credentials and 
if logged in then add products to users cart database from localStorage


*/

const CartPage = (props) => {
  const cart = useSelector((state) => state.cart);
  const auth = useSelector((state) => state.auth);
  const cartItems = cart.cartItems;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.authenticate) {
      dispatch(getCartItems());
    }
  }, [auth.authenticate]);

  const changeQuantity = (_id, change) => {
    const { name, price, img } = cartItems[_id];
    dispatch(addToCart({ _id, name, price, img }, change));
  };

  const onRemoveCartItem = (_id) => {
    dispatch(removeCartItem({ productId: _id }));
  };

  const items = Object.values(cartItems).map((item) => (
    <CartItem
      key={item._id}
      cartItem={item}
      onQuantityInc={(_id) => changeQuantity(_id, 1)}
      onQuantityDec={(_id) => changeQuantity(_id, -1)}
      onRemoveCartItem={props.onlyCartItems ? null : onRemoveCartItem}
    />
  ));

  if (props.onlyCartItems) {
    return <>{items}</>;
  }

  return (
    <Layout>
      <div className="cartContainer">
        <Card headerLeft={`My Cart`} className="cartMain">
          {items.length === 0 ? (
            <div className="emptyState">
              <IoIosCart className="emptyIcon" />
              <p>Your cart is empty.</p>
              <Link to="/" className="buttonLink">Continue shopping</Link>
            </div>
          ) : (
            <>
              {items}
              <div className="cartFooter">
                <div>
                  <MaterialButton title="PLACE ORDER" onClick={() => navigate(`/checkout`)} />
                </div>
              </div>
            </>
          )}
        </Card>
        {items.length > 0 && <PriceDetails {...cartTotals(cartItems)} />}
      </div>
    </Layout>
  );
};

export default CartPage;
