import { useRuntimeConfig } from "#app";
import type { AxiosInstance } from "axios";
import axios from "axios";
import { useAuthStore } from "~/stores/auth";


export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  const API_BASE_URL = config.public.NUXT_API_BASE_URL || "https://api.bspmr.org"; // Default to production API if not set

  // ✅ Public API Client — No token
  const apiClientPub: AxiosInstance = axios.create({
    baseURL: API_BASE_URL + "/api",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // ✅ Authenticated API Client — With token
  const apiClient: AxiosInstance = axios.create({
    baseURL: API_BASE_URL + "/api",
    headers: {
      "Content-Type": "application/json",
    },
  });

  apiClient.interceptors.request.use(
    async (config) => {
      const authStore = useAuthStore();
      const token =
        authStore.token ||
        (process.client ? localStorage.getItem("auth_token") : null);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      console.log("API call initiated...");

      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  apiClient.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.response && error.response.status === 403) {
        console.log(
          "403 Forbidden response received, redirecting to dashboard...",
        );
        if (process.client) {
          window.location.replace("/dashboard");
          return;
        }
      }
      return Promise.reject(error);
    },
  );

  nuxtApp.provide("apiClient", apiClient);
  nuxtApp.provide("apiClientPub", apiClientPub);
});
