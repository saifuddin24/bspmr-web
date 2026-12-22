import { defineStore } from "pinia";
import { ref } from "vue";
import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";

export const useSiteContentStore = defineStore("site-content", () => {
  const content = ref<any>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } =
    useNuxtApp();

  const fetchSiteContent = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/settings");
      content.value = response.data || {};
      return content.value;
    } catch (err: any) {
      error.value = err.message;
      content.value = {};
      return {};
    } finally {
      loading.value = false;
    }
  };

  const fetchAdminContent = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/settings");
      content.value = response.data || {};
      return content.value;
    } catch (err: any) {
      error.value = err.message;
      content.value = {};
      return {};
    } finally {
      loading.value = false;
    }
  };

  const updateContent = async (payload: any) => {
    loading.value = true;
    error.value = null;
    try {
      const settings = Object.entries(payload).map(([name, value]) => ({
        name,
        value: value ?? null,
      }));
      const response = await $apiClient.put("/settings", { settings });
      content.value = response.data?.data || response.data || {};
      return content.value;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    content,
    loading,
    error,
    fetchSiteContent,
    fetchAdminContent,
    updateContent,
  };
});
