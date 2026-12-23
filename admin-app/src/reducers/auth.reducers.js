import { authConstants } from "../actions/constants";

const initState = {
    token: null,
    user: {
        firstName: '',
        lastName: '',
        email: '',
    },
    authenticate: false,
    authenticating: false,
    loading: false,
    error: null,
    message: ''
};

export default (state = initState, action) => {
    switch (action.type) {
        case authConstants.LOGIN_REQUEST:
            return { ...state, authenticating: true, error: null };
        case authConstants.LOGIN_SUCCESS:
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token,
                authenticate: true,
                authenticating: false,
                error: null
            };
        case authConstants.LOGIN_FAILURE:
            return { ...state, authenticating: false, error: action.payload.error };
        case authConstants.LOGOUT_REQUEST:
            return { ...state, loading: true };
        case authConstants.LOGOUT_SUCCESS:
            return { ...initState };
        default:
            return state;
    }
}
