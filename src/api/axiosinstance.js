import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  timeout: 30000,
});

// axiosInstance.interceptors.request.use();

// axios.interceptors.response.use();

export default axiosInstance;
