import { useAuthStore } from "@/store/auth-store";
import { useDialogStore } from "@/store/dialog-store";
import axios from "axios";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  const csrfToken = useAuthStore.getState().csrfToken;

  if (csrfToken) {
    config.headers.set("x-csrf-token", csrfToken);
  }

  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log(error);
    if (error.response?.status === 401) {
      useDialogStore.getState().setLoading(false);
      useDialogStore.getState().closeDialog();
      useAuthStore.getState().clearAuth();
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
