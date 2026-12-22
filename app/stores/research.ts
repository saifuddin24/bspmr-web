import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useResearchStore = defineStore("research", () => {
  const researches = ref<any[]>([]);
  const researchAuthors = ref<any[]>([]);
  const research = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllResearches = async (params: object = {}) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/researches", {
        params,
      });
      const incoming =
        response?.data?.researches ??
        response?.data?.data ??
        response?.data ??
        [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[research] researches payload not array", incoming);
      }
      researches.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      return researches.value;
    } catch (err: any) {
      error.value = err.message;
      researches.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchAuthors = async () => {
    try {
      loading.value = true;
      const response = await $apiClient.get(`/research-authors`);
      const incoming =
        response?.data?.authors ?? response?.data?.data ?? response?.data ?? [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[research] authors payload not array", incoming);
      }
      researchAuthors.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
    } catch (err: any) {
      error.value = err.message;
      researchAuthors.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchPublishedResearches = async (
    limit: number | null = null,
    params: object = {},
  ) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/published-researches", {
        params: { limit, ...params },
      });
      const incoming =
        response?.data?.researches ??
        response?.data?.data ??
        response?.data ??
        [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[research] published payload not array", incoming);
      }
      researches.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
    } catch (err: any) {
      error.value = err.message;
      researches.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchMyResearches = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/my-researches");
      const incoming =
        response?.data?.researches ??
        response?.data?.data ??
        response?.data ??
        [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[research] my payload not array", incoming);
      }
      researches.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
    } catch (err: any) {
      error.value = err.message;
      researches.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchResearch = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get(`/researches/${id}`);
      research.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      research.value = null;
    } finally {
      loading.value = false;
    }
  };

  const fetchResearchByMember = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get(`/researches-by-member/${id}`);
      research.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      research.value = null;
    } finally {
      loading.value = false;
    }
  };

  const fetchResearchCategories = async () => {
    loading.value = true;
    try {
      const response = await $apiClientPub.get("/research-categories");
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      return [];
    } finally {
      loading.value = false;
    }
  };

  const createResearch = async (data: any) => {
    loading.value = true;
    error.value = null;
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      if (data.description) formData.append("description", data.description);
      if (data.category) formData.append("category", data.category);
      if (data.tags && Array.isArray(data.tags)) {
        data.tags.forEach((tag: string) => formData.append("tags[]", tag));
      }
      if (data.publish_info && typeof data.publish_info === "object") {
        Object.entries(data.publish_info).forEach(([key, val]) =>
          formData.append(`publish_info[${key}]`, String(val)),
        );
      }
      if (data.file) {
        formData.append("file", data.file);
      }

      await $apiClient.post("/researches-by-member", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateResearch = async (id: number, data: any) => {
    loading.value = true;
    error.value = null;
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      if (data.description) formData.append("description", data.description);
      if (data.category) formData.append("category", data.category);
      if (data.tags && Array.isArray(data.tags)) {
        data.tags.forEach((tag: string) => formData.append("tags[]", tag));
      }
      if (data.publish_info && typeof data.publish_info === "object") {
        Object.entries(data.publish_info).forEach(([key, val]) =>
          formData.append(`publish_info[${key}]`, String(val)),
        );
      }
      if (data.file && data.file instanceof File) {
        formData.append("file", data.file);
      }

      await $apiClient.post(
        `/researches-by-member/${id}?_method=PUT`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      loading.value = true;
      error.value = null;
      const { data } = await $apiClient.put(`/researches/${id}/status`, {
        status,
      });

      const updated = data.data;
      researches.value = researches.value.map((r) =>
        r.id === id ? updated : r,
      );
      if (research.value?.id === id) research.value = updated;

      return data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteResearch = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.delete(`/researches/${id}`);
      await fetchAllResearches();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    researches,
    researchAuthors,
    research,
    loading,
    error,
    fetchAllResearches,
    fetchPublishedResearches,
    fetchAuthors,
    fetchMyResearches,
    fetchResearch,
    fetchResearchByMember,
    fetchResearchCategories,
    createResearch,
    updateResearch,
    updateStatus,
    deleteResearch,
  };
});
