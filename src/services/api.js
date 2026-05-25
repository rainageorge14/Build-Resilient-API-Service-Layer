import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});



// REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);



// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.warn("Unauthorized access");
      }

      if (status === 403) {
        console.warn("Forbidden access");
      }

      if (status >= 500) {
        console.warn("Server error occurred");
      }
    }

    return Promise.reject(error);
  }
);



// API FUNCTIONS

export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getCart = async () => {
  const response = await api.get("/carts/1");
  return response.data;
};

export const updateCart = async (id, data) => {
  const response = await api.put(`/carts/${id}`, data);
  return response.data;
};

export const getUser = async () => {
  const response = await api.get("/users/1");
  return response.data;
};

export const updateUser = async (data) => {
  const response = await api.put("/users/1", data);
  return response.data;
};

export default api;
