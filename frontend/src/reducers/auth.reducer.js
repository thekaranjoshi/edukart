import { authConstants } from "../actions/constants";

const initState = {
  token: null,
  user: {
    firstName: "",
    lastName: "",
    fullName: "",
    email: "",
    username: "",
  },
  authenticate: false,
  authenticating: false,
  loading: false,
  error: null,
  message: "",
};

export default (state = initState, action) => {
  switch (action.type) {
    case authConstants.CLEAR_AUTH_MESSAGES:
      return { ...state, error: null, message: "" };
    case authConstants.LOGIN_REQUEST:
      return { ...state, authenticating: true, error: null, message: "" };
    case authConstants.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        authenticate: true,
        authenticating: false,
        error: null,
        message: "",
      };
    case authConstants.LOGIN_FAILURE:
      return { ...state, authenticating: false, error: action.payload.error };
    case authConstants.LOGOUT_REQUEST:
      return { ...state, loading: true };
    case authConstants.LOGOUT_SUCCESS:
      return { ...initState };
    case authConstants.SIGNUP_REQUEST:
      return { ...state, error: null, message: "" };
    case authConstants.SIGNUP_SUCCESS:
      return { ...state, message: "Account created. You can log in now." };
    case authConstants.SIGNUP_FAILURE:
      return { ...state, error: action.payload.error };
    default:
      return state;
  }
};
