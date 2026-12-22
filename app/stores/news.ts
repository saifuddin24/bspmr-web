import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useNewsStore = defineStore("news", () => {
  const newsList = ref<any[]>([]);
  const news = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);
  const { $router } = useNuxtApp();

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllNews = async () => {
    try {
      loading.value = true;
      const response = await $apiClient.get("/news");
      newsList.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      newsList.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchMyNews = async () => {
    try {
      loading.value = true;
      const response = await $apiClient.get("/my-news");
      newsList.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      newsList.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchPublishedNews = async (params = {}) => {
    try {
      loading.value = true;
      const response = await $apiClientPub.get("/published-news", {
        params
      });
      newsList.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      newsList.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchNews = async (id: number) => {
    try {
      loading.value = true;
      const response = await $apiClientPub.get(`/news/${id}`);
      news.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      news.value = null;
    } finally {
      loading.value = false;
    }
  };

  const fetchNewsByMember = async (id: number) => {
    try {
      loading.value = true;
      const response = await $apiClient.get(`/news-by-member/${id}`);
      news.value = response.data || null;
    } catch (err: any) {
      if (err.status === 401) {
        $router.push("/my-activities/news");
      }
      error.value = err.message;
      news.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createNews = async (formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post("/news", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createNewsByMember = async (formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post("/news-by-member", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateNews = async (id: number, formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post(`/news/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchNews(id);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateNewsByMember = async (id: number, formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post(`/news-by-member/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchNews(id);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateStatus = async (
    id: number,
    status: "Pending" | "Published" | "Rejected" | "Archived"
  ) => {
    loading.value = true;
    error.value = null;

    try {
      const { data } = await $apiClient.put(`/news/${id}/status`, { status });

      const updated = data.news;

      const index = newsList.value.findIndex((n) => n.id === id);
      if (index !== -1) {
        newsList.value[index] = updated;
      }

      if (news.value && news.value.id === id) {
        news.value = updated;
      }

      return data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteNews = async (id: number) => {
    try {
      loading.value = true;
      await $apiClient.delete(`/news/${id}`);
      await fetchAllNews();
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    newsList,
    news,
    loading,
    error,
    fetchAllNews,
    fetchMyNews,
    fetchPublishedNews,
    fetchNews,
    fetchNewsByMember,
    createNews,
    createNewsByMember,
    updateNews,
    updateNewsByMember,
    updateStatus,
    deleteNews,
  };
});
