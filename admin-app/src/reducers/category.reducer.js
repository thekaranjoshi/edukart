import { categoryConstansts } from "../actions/constants";

const initState = {
    categories: [],
    loading: false,
    error: null
};


const buildNewCategories = (parentId, categories, category) => {
    const newCategory = {
        _id: category._id,
        name: category.name,
        slug: category.slug,
        parentId: category.parentId,
        type: category.type,
        children: []
    };

    if(!parentId){
        return [...categories, newCategory];
    }

    return categories.map(cat =>
        cat._id === parentId
            ? { ...cat, children: [...cat.children, newCategory] }
            : { ...cat, children: buildNewCategories(parentId, cat.children, category) }
    );
}


export default (state = initState, action) => {
    switch(action.type){
        case categoryConstansts.GET_ALL_CATEGORIES_SUCCESS:
            return { ...state, categories: action.payload.categories };
        case categoryConstansts.ADD_NEW_CATEGORY_REQUEST:
        case categoryConstansts.UPDATE_CATEGORIES_REQUEST:
        case categoryConstansts.DELETE_CATEGORIES_REQUEST:
            return { ...state, loading: true, error: null };
        case categoryConstansts.ADD_NEW_CATEGORY_SUCCESS: {
            const { category } = action.payload;
            return {
                ...state,
                categories: buildNewCategories(category.parentId, state.categories, category),
                loading: false,
            };
        }
        case categoryConstansts.UPDATE_CATEGORIES_SUCCESS:
        case categoryConstansts.DELETE_CATEGORIES_SUCCESS:
            return { ...state, loading: false };
        case categoryConstansts.GET_ALL_CATEGORIES_FAILURE:
        case categoryConstansts.ADD_NEW_CATEGORY_FAILURE:
        case categoryConstansts.UPDATE_CATEGORIES_FAILURE:
        case categoryConstansts.DELETE_CATEGORIES_FAILURE:
            return { ...state, loading: false, error: action.payload.error };
        default:
            return state;
    }
}
