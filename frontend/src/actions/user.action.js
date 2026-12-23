import { cartConstants, userConstants } from "./constants";
import axios, { errorMessage } from "../helpers/axios";

export const getAddress = () => {
  return async (dispatch) => {
    dispatch({ type: userConstants.GET_USER_ADDRESS_REQUEST });
    try {
      const res = await axios.post(`/user/getaddress`);
      const { userAddress: { address } } = res.data;
      dispatch({ type: userConstants.GET_USER_ADDRESS_SUCCESS, payload: { address } });
    } catch (error) {
      dispatch({ type: userConstants.GET_USER_ADDRESS_FAILURE, payload: { error: errorMessage(error) } });
    }
  };
};

// returns the saved address, or null if it was rejected
export const addAddress = (payload) => {
  return async (dispatch) => {
    dispatch({ type: userConstants.ADD_USER_ADDRESS_REQUEST });
    try {
      const res = await axios.post(`/user/address/create`, { payload });
      const { address: { address } } = res.data;
      dispatch({ type: userConstants.ADD_USER_ADDRESS_SUCCESS, payload: { address } });
      const id = payload.address._id;
      return id ? address.find((adr) => adr._id === id) : address[address.length - 1];
    } catch (error) {
      dispatch({ type: userConstants.ADD_USER_ADDRESS_FAILURE, payload: { error: errorMessage(error) } });
      return null;
    }
  };
};

export const addOrder = (payload) => {
  return async (dispatch) => {
    dispatch({ type: userConstants.ADD_USER_ORDER_REQUEST });
    try {
      const res = await axios.post(`/addOrder`, payload);
      const { order } = res.data;
      dispatch({ type: cartConstants.RESET_CART });
      dispatch({ type: userConstants.ADD_USER_ORDER_SUCCESS, payload: { order } });
      return order;
    } catch (error) {
      dispatch({ type: userConstants.ADD_USER_ORDER_FAILURE, payload: { error: errorMessage(error) } });
      return null;
    }
  };
};

export const getOrders = () => {
  return async (dispatch) => {
    dispatch({ type: userConstants.GET_USER_ORDER_REQUEST });
    try {
      const res = await axios.get(`/getOrders`);
      dispatch({ type: userConstants.GET_USER_ORDER_SUCCESS, payload: { orders: res.data.orders } });
    } catch (error) {
      dispatch({ type: userConstants.GET_USER_ORDER_FAILURE, payload: { error: errorMessage(error) } });
    }
  };
};

// single order with complete info and delivery location
export const getOrder = (payload) => {
  return async (dispatch) => {
    dispatch({ type: userConstants.GET_USER_ORDER_DETAILS_REQUEST });
    try {
      const res = await axios.post(`/getOrder`, payload);
      dispatch({ type: userConstants.GET_USER_ORDER_DETAILS_SUCCESS, payload: { order: res.data.order } });
    } catch (error) {
      dispatch({ type: userConstants.GET_USER_ORDER_DETAILS_FAILURE, payload: { error: errorMessage(error) } });
    }
  };
};
