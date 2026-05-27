import axios from "axios";

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`,
  timeout: 10000,
});

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear bad token — let AuthProvider/PrivateRoute handle the redirect
      // Don't use window.location here as it causes redirect loops during session restore
      localStorage.removeItem("authToken");
    }
    return Promise.reject(error);
  }
);

export default instance;
