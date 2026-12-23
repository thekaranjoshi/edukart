import axios from "axios";
import { api } from "../urlConfig";
import store from "../store";
import { authConstants, cartConstants } from "../actions/constants";
import { session } from "./session";

const axiosIntance = axios.create({ baseURL: api });

// In the demo build requests are answered inside the browser. A normal build drops this code.
if (import.meta.env.VITE_DEMO === "true") {
  axiosIntance.defaults.adapter = async (config) =>
    (await import("../../../shared/demo/mockApi.js")).default(config);
}

axiosIntance.interceptors.request.use((req) => {
  const token = session.token();
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

axiosIntance.interceptors.response.use(
  (res) => res,
  (error) => {
    // an expired or invalid token signs the user out
    if (error.response?.status === 401 && session.token()) {
      session.clear();
      store.dispatch({ type: authConstants.LOGOUT_SUCCESS });
      store.dispatch({ type: cartConstants.RESET_CART });
    }
    return Promise.reject(error);
  }
);

export const errorMessage = (error) =>
  error.response?.data?.error || error.response?.data?.message || "Could not reach the server";

export default axiosIntance;
