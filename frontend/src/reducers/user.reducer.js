import { authConstants, userConstants } from "../actions/constants";

const initState = {
  address: [],
  orders: [],
  orderDetails: {},
  error: null,
  loading: false,
  orderFetching: false,
  placedOrderId: null,
};

export default (state = initState, action) => {
  switch (action.type) {
    case authConstants.LOGOUT_SUCCESS:
      return { ...initState };
    case userConstants.GET_USER_ADDRESS_REQUEST:
    case userConstants.ADD_USER_ADDRESS_REQUEST:
      return { ...state, loading: true, error: null };
    case userConstants.GET_USER_ADDRESS_SUCCESS:
    case userConstants.ADD_USER_ADDRESS_SUCCESS:
      return { ...state, address: action.payload.address, loading: false };
    case userConstants.GET_USER_ADDRESS_FAILURE:
    case userConstants.ADD_USER_ADDRESS_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case userConstants.GET_USER_ORDER_REQUEST:
      return { ...state, orderFetching: true };
    case userConstants.GET_USER_ORDER_SUCCESS:
      return { ...state, orders: action.payload.orders, orderFetching: false };
    case userConstants.GET_USER_ORDER_FAILURE:
      return { ...state, error: action.payload.error, orderFetching: false };
    case userConstants.GET_USER_ORDER_DETAILS_REQUEST:
      return { ...state, orderDetails: {}, error: null };
    case userConstants.GET_USER_ORDER_DETAILS_SUCCESS:
      return { ...state, orderDetails: action.payload.order };
    case userConstants.GET_USER_ORDER_DETAILS_FAILURE:
      return { ...state, error: action.payload.error };
    case userConstants.ADD_USER_ORDER_REQUEST:
      return { ...state, error: null };
    case userConstants.ADD_USER_ORDER_SUCCESS:
      return { ...state, placedOrderId: action.payload.order._id };
    case userConstants.ADD_USER_ORDER_FAILURE:
      return { ...state, error: action.payload.error };
    default:
      return state;
  }
};
