import axios from "../helpers/axios";
import { cartConstants } from "./constants";
import store from "../store";
import { session } from "../helpers/session";

const getCartItems = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: cartConstants.ADD_TO_CART_REQUEST });
      const res = await axios.post(`/user/getCartItems`);
      const { cartItems } = res.data;
      if (cartItems) {
        dispatch({ type: cartConstants.ADD_TO_CART_SUCCESS, payload: { cartItems } });
      }
    } catch (error) {
      console.error(error);
    }
  };
};

export const addToCart = (product, newQty = 1) => {
  return async (dispatch) => {
    const { cart, auth } = store.getState();
    const current = cart.cartItems[product._id];
    const qty = current ? current.qty + newQty : 1;
    if (qty < 1) return;
    const cartItems = { ...cart.cartItems, [product._id]: { ...product, qty } };

    // show the change at once, then save it
    dispatch({ type: cartConstants.ADD_TO_CART_SUCCESS, payload: { cartItems } });

    if (!auth.authenticate) {
      session.saveGuestCart(cartItems);
      return;
    }
    try {
      await axios.post(`/user/cart/addtocart`, { cartItems: [{ product: product._id, quantity: qty }] });
      await dispatch(getCartItems());
    } catch (error) {
      console.error(error);
    }
  };
};

export const removeCartItem = ({ productId }) => {
  return async (dispatch) => {
    const { cart, auth } = store.getState();
    if (!auth.authenticate) {
      const { [productId]: removed, ...cartItems } = cart.cartItems;
      session.saveGuestCart(cartItems);
      dispatch({ type: cartConstants.ADD_TO_CART_SUCCESS, payload: { cartItems } });
      return;
    }
    try {
      dispatch({ type: cartConstants.REMOVE_CART_ITEM_REQUEST });
      await axios.post(`/user/cart/removeItem`, { payload: { productId } });
      dispatch({ type: cartConstants.REMOVE_CART_ITEM_SUCCESS });
      await dispatch(getCartItems());
    } catch (error) {
      console.error(error);
    }
  };
};

// loads the saved cart; a guest cart is moved into the account after login
export const updateCart = () => {
  return async (dispatch) => {
    const { auth } = store.getState();
    const guestCart = session.guestCart();

    if (!auth.authenticate) {
      if (guestCart) {
        dispatch({ type: cartConstants.ADD_TO_CART_SUCCESS, payload: { cartItems: guestCart } });
      }
      return;
    }

    session.clearGuestCart();
    const items = Object.values(guestCart || {}).map((item) => ({ product: item._id, quantity: item.qty }));
    if (items.length > 0) {
      try {
        await axios.post(`/user/cart/addtocart`, { cartItems: items });
      } catch (error) {
        console.error(error);
      }
    }
    await dispatch(getCartItems());
  };
};

export { getCartItems };
