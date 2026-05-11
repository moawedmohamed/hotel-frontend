import axios from 'axios';
import { ENV } from '../config/env';
import { useAuthStore } from '../../features/auth/store/authStore';

const axiosInstance = axios.create({
  baseURL: `${ENV.API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
})
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/users/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");

        const res = await axiosInstance.post("/users/refresh", {
          refreshToken,
        });

        const newAccessToken = res.data.accessToken;

        localStorage.setItem("token", newAccessToken);

        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${newAccessToken}`;

        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

        return axiosInstance(originalRequest);
      } catch (err: unknown) {
        console.log(err)
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        useAuthStore.getState().clearSession();
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;