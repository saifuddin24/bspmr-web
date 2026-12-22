import { defineStore } from "pinia";
import { ref } from "vue";
import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";

export const useNoticeStore = defineStore("notice", () => {
  const notices = ref<any[]>([]);
  const notice = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllNotices = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/notices");
      notices.value = response.data || [];
      return notices.value;
    } catch (err: any) {
      error.value = err.message;
      notices.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchPublishedNotices = async (limit: number | null = null) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/published-notices", {
        params: { limit },
      });
      notices.value = response.data || [];
      return notices.value;
    } catch (err: any) {
      error.value = err.message;
      notices.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  const fetchNotice = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get(`/notices/${id}`);
      notice.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      notice.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createNotice = async (noticeData: any) => {
    loading.value = true;
    error.value = null;
    try {
      const formData = new FormData();
      formData.append("title", noticeData.title);
      formData.append("description", noticeData.description);
      formData.append("publish_date", noticeData.publish_date);
      formData.append("type", noticeData.type);

      if (noticeData.file) {
        formData.append("file", noticeData.file);
      }

      await $apiClient.post("/notices", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateNotice = async (id: number, noticeData: any) => {
    loading.value = true;
    error.value = null;
    try {
      const formData = new FormData();
      formData.append("title", noticeData.title);
      formData.append("description", noticeData.description);
      formData.append("publish_date", noticeData.publish_date);
      formData.append("type", noticeData.type);

      if (noticeData.file) {
        formData.append("file", noticeData.file);
      }

      await $apiClient.post(`/notices/${id}?_method=PUT`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await fetchNotice(id);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteNotice = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.delete(`/notices/${id}`);
      await fetchAllNotices();
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    notices,
    notice,
    loading,
    error,
    fetchAllNotices,
    fetchPublishedNotices,
    fetchNotice,
    createNotice,
    updateNotice,
    deleteNotice,
  };
});
