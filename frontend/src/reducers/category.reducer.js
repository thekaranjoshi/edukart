import { categoryConstansts } from "../actions/constants";

const initState = {
    categories: [],
    loading: false,
    error: null
};

export default (state = initState, action) => {
    switch(action.type){
        case categoryConstansts.GET_ALL_CATEGORIES_SUCCESS:
            return { ...state, categories: action.payload.categories, error: null };
        case categoryConstansts.GET_ALL_CATEGORIES_FAILURE:
            return { ...state, error: action.payload.error };
        default:
            return state;
    }
}
