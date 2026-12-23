import axios, { errorMessage } from "../helpers/axios";
import { categoryConstansts } from "./constants";

const getAllCategory = () => {
    return async dispatch => {
        dispatch({ type: categoryConstansts.GET_ALL_CATEGORIES_REQUEST });
        try {
            const res = await axios.get(`category/getcategory`);
            dispatch({
                type: categoryConstansts.GET_ALL_CATEGORIES_SUCCESS,
                payload: { categories: res.data.categoryList }
            });
        } catch (error) {
            dispatch({
                type: categoryConstansts.GET_ALL_CATEGORIES_FAILURE,
                payload: { error: errorMessage(error) }
            });
        }
    }
}

export const addCategory = (form) => {
    return async dispatch => {
        dispatch({ type: categoryConstansts.ADD_NEW_CATEGORY_REQUEST });
        try {
            const res = await axios.post(`/category/create`, form);
            dispatch({
                type: categoryConstansts.ADD_NEW_CATEGORY_SUCCESS,
                payload: { category: res.data.category }
            });
        } catch (error) {
            dispatch({
                type: categoryConstansts.ADD_NEW_CATEGORY_FAILURE,
                payload: { error: errorMessage(error) }
            });
        }
    }
}

export const updateCategories = (form) => {
    return async dispatch => {
        dispatch({ type: categoryConstansts.UPDATE_CATEGORIES_REQUEST });
        try {
            await axios.post(`/category/update`, form);
            dispatch({ type: categoryConstansts.UPDATE_CATEGORIES_SUCCESS });
        } catch (error) {
            dispatch({
                type: categoryConstansts.UPDATE_CATEGORIES_FAILURE,
                payload: { error: errorMessage(error) }
            });
        }
        await dispatch(getAllCategory());
    }
}

export const deleteCategories = (ids) => {
    return async dispatch => {
        dispatch({ type: categoryConstansts.DELETE_CATEGORIES_REQUEST });
        try {
            await axios.post(`/category/delete`, { payload: { ids } });
            dispatch({ type: categoryConstansts.DELETE_CATEGORIES_SUCCESS });
        } catch (error) {
            dispatch({
                type: categoryConstansts.DELETE_CATEGORIES_FAILURE,
                payload: { error: errorMessage(error) }
            });
        }
        await dispatch(getAllCategory());
    }
}

export {
    getAllCategory
}
