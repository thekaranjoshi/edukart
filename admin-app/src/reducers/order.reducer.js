import { authConstants, orderConstants } from "../actions/constants";

const initState = {
  orders: [],
  error: null,
};

export default (state = initState, action) => {
  switch (action.type) {
    case orderConstants.GET_CUSTOMER_ORDER_SUCCESS:
      return { ...state, orders: action.payload.orders };
    case orderConstants.UPDATE_CUSTOMER_ORDER_REQUEST:
      return { ...state, error: null };
    case orderConstants.GET_CUSTOMER_ORDER_FAILURE:
    case orderConstants.UPDATE_CUSTOMER_ORDER_FAILURE:
      return { ...state, error: action.payload.error };
    case authConstants.LOGOUT_SUCCESS:
      return { ...initState };
    default:
      return state;
  }
};
