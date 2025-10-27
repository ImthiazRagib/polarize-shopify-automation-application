// src/utils/apiClient.js
import axios from "axios";

// Create an axios instance
const apiClient = axios.create({
  baseURL: process.env.ENDPOINT_URL, // your base API URL
  timeout: 10000, // optional: 10 seconds
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Example: Add token if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("➡️ Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error("❌ Request error:", error);
    return Promise.reject(error);
  },
);

// ✅ Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log("✅ Response:", response.status, response.config.url);
    return response.data; // unwraps the data automatically
  },
  (error) => {
    console.error("❌ API Error:", error.response || error.message);

    // Example: Handle 401 Unauthorized globally
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login"; // redirect to login
    }

    return Promise.reject(error);
  },
);

export default apiClient;
