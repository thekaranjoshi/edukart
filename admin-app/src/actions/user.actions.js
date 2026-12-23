import { userContants } from "./constants";
import axios from "../helpers/axios";

export const signup = (user) => {

    console.log(user)

    return async (dispatch) => {

        dispatch({ type: userContants.USER_REGISTER_REQUEST });
        axios.post(`/admin/signup`, {
            ...user
        }).then((res) => {
            console.log(res);
            if(res.status === 201){
                const { message } = res.data;
                dispatch({
                    type: userContants.USER_REGISTER_SUCCESS,
                    payload: {message}
                });
            }else{
                if(res.status === 400){
                    dispatch({
                        type: userContants.USER_REGISTER_FAILURE,
                        payload: { error: res.data.error }
                    });
                }
            }
          }, (error) => {
            console.log(error);
            dispatch({
                type: userContants.USER_REGISTER_FAILURE,
                payload: { error: error }
            });
        });
    }
}