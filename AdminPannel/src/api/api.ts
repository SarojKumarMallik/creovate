import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const BASE_URL =
  import.meta.env.VITE_BASE_URL ||
  (import.meta.env.VITE_API_URL?.startsWith("http")
    ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "")
    : "");

const API = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Attempt a single silent token refresh on 401 before redirecting to login
let isRefreshing = false;

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const isAuthRoute = originalRequest?.url?.includes("/admin/auth/");

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !isAuthRoute &&
      !isRefreshing
    ) {
      originalRequest._retry = true;
      isRefreshing = true;
      try {
        await API.post("/admin/auth/refresh");
        isRefreshing = false;
        return API(originalRequest);
      } catch {
        isRefreshing = false;
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export const getImageUrl = (imagePath?: string) => {
  if (!imagePath) return "";
  if (imagePath.startsWith("http")) return imagePath;
  const cleanPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${BASE_URL}${cleanPath}`;
};

export default API;
