import type { AxiosInstance } from "axios";

// Shared helpers for the conference admin pages (API: /api/conference/admin).
export const useConferenceAdmin = () => {
  const { $apiClient } = useNuxtApp();
  const api = $apiClient as AxiosInstance;
  const base = "/conference/admin";

  const imageUrl = (value?: string | null): string | null => {
    if (!value) return null;
    const apiBase = api.defaults.baseURL;
    if (!apiBase) return value;
    try {
      const apiUrl = new URL(apiBase);
      const image = new URL(value, apiUrl.origin);
      if (image.pathname.startsWith("/storage/conference/") &&
          (value.startsWith("/") || ["localhost", "127.0.0.1", "[::1]"].includes(image.hostname))) {
        return new URL(image.pathname + image.search, apiUrl.origin).href;
      }
    } catch {
      return value;
    }
    return value;
  };

  const errorMessage = (error: any, fallback = "Something went wrong.") => {
    const data = error?.response?.data;
    if (data?.errors) {
      return Object.values(data.errors).flat().join("\n");
    }
    return data?.message || fallback;
  };

  const fieldErrors = (error: any): Record<string, string[]> =>
    error?.response?.data?.errors || {};

  const upload = async (file: File, folder: string): Promise<string> => {
    const body = new FormData();
    body.append("file", file);
    body.append("folder", folder);
    const { data } = await api.post(`${base}/uploads`, body, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return imageUrl(data.url)!;
  };

  // "2026-12-05 09:00:00" -> "2026-12-05T09:00" for datetime-local inputs.
  const toInputDateTime = (value?: string | null) =>
    value ? value.replace(" ", "T").slice(0, 16) : "";

  const formatDateTime = (value?: string | null) => {
    if (!value) return "—";
    const date = new Date(value.replace(" ", "T"));
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const money = (amount: number | string, currency = "BDT") => {
    const value = Number(amount || 0).toLocaleString("en-IN");
    return currency === "USD" ? `US$${value}` : `৳${value}`;
  };

  return { api, base, imageUrl, errorMessage, fieldErrors, upload, toInputDateTime, formatDateTime, money };
};
