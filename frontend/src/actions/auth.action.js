import { authConstants, cartConstants } from "./constants";
import axios, { errorMessage } from "../helpers/axios";
import { session } from "../helpers/session";

// new update signup action
export const signup = (user) => {
  return async (dispatch) => {
    dispatch({ type: authConstants.SIGNUP_REQUEST });
    try {
      await axios.post(`/signup`, user);
      dispatch({ type: authConstants.SIGNUP_SUCCESS });
      return true;
    } catch (error) {
      dispatch({ type: authConstants.SIGNUP_FAILURE, payload: { error: errorMessage(error) } });
      return false;
    }
  };
};

export const login = (credentials) => {
  return async (dispatch) => {
    dispatch({ type: authConstants.LOGIN_REQUEST });
    try {
      const res = await axios.post(`/signin`, credentials);
      const { token, user } = res.data;
      session.start(token, user);
      dispatch({ type: authConstants.LOGIN_SUCCESS, payload: { token, user } });
    } catch (error) {
      dispatch({ type: authConstants.LOGIN_FAILURE, payload: { error: errorMessage(error) } });
    }
  };
};

export const clearAuthMessages = () => ({ type: authConstants.CLEAR_AUTH_MESSAGES });

export const isUserLoggedIn = () => {
  return async (dispatch) => {
    const token = session.token();
    const user = session.user();
    if (token && user) {
      dispatch({ type: authConstants.LOGIN_SUCCESS, payload: { token, user } });
    }
  };
};

export const signout = () => {
  return async (dispatch) => {
    dispatch({ type: authConstants.LOGOUT_REQUEST });
    session.clear();
    dispatch({ type: authConstants.LOGOUT_SUCCESS });
    dispatch({ type: cartConstants.RESET_CART });
  };
};
