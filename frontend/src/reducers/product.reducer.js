import { productConstants } from "../actions/constants";

const initState = {
  products: [],
  listSlug: null,
  listLoading: false,
  listError: null,
  priceRange: {},
  productsByPrice: {},
  pageRequest: false,
  page: {},
  error: null,
  productDetails: {},
  loading: false,
};

export default (state = initState, action) => {
  switch (action.type) {
    case productConstants.GET_PRODUCTS_BY_SLUG_REQUEST:
      return {
        ...state,
        listSlug: action.payload.slug,
        listLoading: true,
        listError: null,
        products: [],
        priceRange: {},
        productsByPrice: {},
      };
    case productConstants.GET_PRODUCTS_BY_SLUG_FAILURE:
      if (action.payload.slug !== state.listSlug) return state;
      return { ...state, listLoading: false, listError: action.payload.error };
    case productConstants.GET_PRODUCTS_BY_SLUG:
      if (action.payload.slug !== state.listSlug) return state; // an older answer
      return {
        ...state,
        listLoading: false,
        products: action.payload.products,
        priceRange: action.payload.priceRange || {},
        productsByPrice: action.payload.productsByPrice || {},
      };
    case productConstants.GET_PRODUCT_PAGE_REQUEST:
      return { ...state, pageRequest: true, page: {} };
    case productConstants.GET_PRODUCT_PAGE_SUCCESS:
      return { ...state, page: action.payload.page, pageRequest: false };
    case productConstants.GET_PRODUCT_PAGE_FAILURE:
      return { ...state, pageRequest: false, error: action.payload.error };
    case productConstants.GET_PRODUCT_DETAILS_BY_ID_REQUEST:
      return { ...state, loading: true, error: null };
    case productConstants.GET_PRODUCT_DETAILS_BY_ID_SUCCESS:
      return { ...state, loading: false, productDetails: action.payload.productDetails };
    case productConstants.GET_PRODUCT_DETAILS_BY_ID_FAILURE:
      return { ...state, loading: false, productDetails: {}, error: action.payload.error };
    default:
      return state;
  }
};
