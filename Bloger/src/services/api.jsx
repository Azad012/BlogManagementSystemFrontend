import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: "http://localhost:8080/api", // Your Spring Boot backend
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request interceptor: attach JWT automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // always read latest token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor: handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Example: handle 401 Unauthorized globally
    if (error.response && error.response.status === 401) {
      console.warn("Unauthorized! Logging out...");
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      window.location.href = "/login"; // redirect to login
    }

    return Promise.reject(error.response?.data || error);
  }
);

export default api;
