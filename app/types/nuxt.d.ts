// types/nuxt.d.ts
import type { AxiosInstance } from "axios";

// Extend the NuxtApp type to include $apiClient
declare module "#app" {
  interface NuxtApp {
    $apiClient: AxiosInstance;
    $apiClientPub: AxiosInstance;
  }
}
