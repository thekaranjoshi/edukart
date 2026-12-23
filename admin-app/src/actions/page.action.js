import axios, { errorMessage } from "../helpers/axios";
import { pageConstants } from "./constants";

export const createPage = (form) => {
    return async dispatch => {
        dispatch({ type: pageConstants.CREATE_PAGE_REQUEST });
        try {
            const res = await axios.post('/page/create', form);
            dispatch({
                type: pageConstants.CREATE_PAGE_SUCCESS,
                payload: { page: res.data.page }
            });
            return true;
        } catch (error) {
            dispatch({
                type: pageConstants.CREATE_PAGE_FAILURE,
                payload: { error: errorMessage(error) }
            });
            return false;
        }
    }
}
