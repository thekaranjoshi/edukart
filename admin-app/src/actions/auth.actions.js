import { authConstants } from "./constants";
import axios, { errorMessage } from "../helpers/axios";
import { session } from "../helpers/session";

export const login = (credentials) => {
    return async (dispatch) => {
        dispatch({ type: authConstants.LOGIN_REQUEST });
        try {
            const res = await axios.post(`/admin/signin`, credentials);
            const { token, user } = res.data;
            session.start(token, user);
            dispatch({ type: authConstants.LOGIN_SUCCESS, payload: { token, user } });
        } catch (error) {
            dispatch({ type: authConstants.LOGIN_FAILURE, payload: { error: errorMessage(error) } });
        }
    }
}

export const isUserLoggedIn = () => {
    return async dispatch => {
        const token = session.token();
        const user = session.user();
        if (token && user) {
            dispatch({ type: authConstants.LOGIN_SUCCESS, payload: { token, user } });
        }
    }
}

export const signout = () => {
    return async dispatch => {
        dispatch({ type: authConstants.LOGOUT_REQUEST });
        try {
            await axios.post(`/admin/signout`);
        } catch (error) {
            console.error(error);
        }
        session.clear();
        dispatch({ type: authConstants.LOGOUT_SUCCESS });
    }
}
