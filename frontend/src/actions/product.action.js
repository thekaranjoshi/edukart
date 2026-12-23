import axios, { errorMessage } from "../helpers/axios";
import { productConstants } from "./constants";

export const getProductsBySlug = (slug) => {
    return async dispatch => {
        dispatch({ type: productConstants.GET_PRODUCTS_BY_SLUG_REQUEST, payload: { slug } });
        try {
            const res = await axios.get(`/products/${encodeURIComponent(slug)}`);
            dispatch({ type: productConstants.GET_PRODUCTS_BY_SLUG, payload: { ...res.data, slug } });
        } catch (error) {
            dispatch({ type: productConstants.GET_PRODUCTS_BY_SLUG_FAILURE, payload: { slug, error: errorMessage(error) } });
        }
    }
}

export const getProductPage = ({ cid }) => {
    return async dispatch => {
        dispatch({ type: productConstants.GET_PRODUCT_PAGE_REQUEST });
        try {
            const res = await axios.get(`/page/${encodeURIComponent(cid)}/page`);
            dispatch({ type: productConstants.GET_PRODUCT_PAGE_SUCCESS, payload: { page: res.data.page } });
        } catch (error) {
            dispatch({ type: productConstants.GET_PRODUCT_PAGE_FAILURE, payload: { error: errorMessage(error) } });
        }
    }
}

export const getProductDetailsById = ({ productId }) => {
    return async dispatch => {
        dispatch({ type: productConstants.GET_PRODUCT_DETAILS_BY_ID_REQUEST });
        try {
            const res = await axios.get(`/product/${encodeURIComponent(productId)}`);
            dispatch({
                type: productConstants.GET_PRODUCT_DETAILS_BY_ID_SUCCESS,
                payload: { productDetails: res.data.product }
            });
        } catch (error) {
            dispatch({
                type: productConstants.GET_PRODUCT_DETAILS_BY_ID_FAILURE,
                payload: { error: errorMessage(error) }
            });
        }
    }
}
