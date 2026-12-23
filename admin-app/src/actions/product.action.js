import axios, { errorMessage } from "../helpers/axios";
import { productConstants } from "./constants";

// new action
const getProducts = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: productConstants.GET_ALL_PRODUCTS_REQUEST });
      const res = await axios.post(`product/getProducts`);
      dispatch({
        type: productConstants.GET_ALL_PRODUCTS_SUCCESS,
        payload: { products: res.data.products },
      });
    } catch (error) {
      dispatch({ type: productConstants.GET_ALL_PRODUCTS_FAILURE });
    }
  };
};

// modified actrion
// returns an error message, or null when the product was saved
export const addProduct = (form) => {
  return async (dispatch) => {
    dispatch({ type: productConstants.ADD_PRODUCT_REQUEST });
    try {
      await axios.post(`product/create`, form);
    } catch (error) {
      dispatch({ type: productConstants.ADD_PRODUCT_FAILURE });
      return errorMessage(error);
    }
    dispatch({ type: productConstants.ADD_PRODUCT_SUCCESS });
    await dispatch(getProducts());
    return null;
  };
};

// new action
export const deleteProductById = (payload) => {
  return async (dispatch) => {
    dispatch({ type: productConstants.DELETE_PRODUCT_BY_ID_REQUEST });
    try {
      await axios.delete(`product/deleteProductById`, { data: { payload } });
      dispatch({ type: productConstants.DELETE_PRODUCT_BY_ID_SUCCESS });
      await dispatch(getProducts());
    } catch (error) {
      dispatch({
        type: productConstants.DELETE_PRODUCT_BY_ID_FAILURE,
        payload: { error: errorMessage(error) },
      });
    }
  };
};
