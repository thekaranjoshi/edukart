import axios, { errorMessage } from "../helpers/axios";
import { orderConstants } from "./constants";

export const getCustomerOrders = () => {
  return async (dispatch) => {
    dispatch({ type: orderConstants.GET_CUSTOMER_ORDER_REQUEST });
    try {
      const res = await axios.post("/order/getCustomerOrders");
      dispatch({
        type: orderConstants.GET_CUSTOMER_ORDER_SUCCESS,
        payload: { orders: res.data.orders },
      });
    } catch (error) {
      dispatch({
        type: orderConstants.GET_CUSTOMER_ORDER_FAILURE,
        payload: { error: errorMessage(error) },
      });
    }
  };
};

export const updateOrder = (payload) => {
  return async (dispatch) => {
    dispatch({ type: orderConstants.UPDATE_CUSTOMER_ORDER_REQUEST });
    try {
      await axios.post("/order/update", payload);
      dispatch({ type: orderConstants.UPDATE_CUSTOMER_ORDER_SUCCESS });
      await dispatch(getCustomerOrders());
    } catch (error) {
      dispatch({
        type: orderConstants.UPDATE_CUSTOMER_ORDER_FAILURE,
        payload: { error: errorMessage(error) },
      });
    }
  };
};
