import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

interface Institute {
  id: number;
  name: string;
  type: "Govt" | "Private";
  status: "Active" | "Inactive";
  created_at?: string;
  updated_at?: string;
}

export const useInstituteStore = defineStore("institute", () => {
  const institutes = ref<Institute[]>([]);
  const institute = ref<Institute | null>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { $apiClient, $apiClientPub } = useNuxtApp() as {
    $apiClient: AxiosInstance;
    $apiClientPub: AxiosInstance;
  };

  const fetchInstitutes = async (params = {}) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/institutes", {
        params: params,
      });

      institutes.value = response.data || [];
    } catch (err: any) {
      error.value = err.message || "Failed to fetch institutes";
      institutes.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchActiveInstitutes = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/active-institutes");
      institutes.value = JSON.parse(JSON.stringify(response.data || []));
    } catch (err: any) {
      error.value = err.message || "Failed to fetch institutes";
      institutes.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchInstitute = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get(`/institutes/${id}`);
      institute.value = response.data;
    } catch (err: any) {
      error.value = err.message || "Failed to fetch institute";
      institute.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createInstitute = async (instituteData: Omit<Institute, "id">) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.post("/institutes", instituteData);
      await fetchInstitutes();
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateInstitute = async (
    id: number,
    instituteData: Partial<Institute>
  ) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.put(`/institutes/${id}`, instituteData);
      await fetchInstitutes();
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteInstitute = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.delete(`/institutes/${id}`);
      await fetchInstitutes(); // লিস্ট আপডেট
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    institutes,
    institute,
    loading,
    error,
    fetchInstitutes,
    fetchActiveInstitutes,
    fetchInstitute,
    createInstitute,
    updateInstitute,
    deleteInstitute,
  };
});
