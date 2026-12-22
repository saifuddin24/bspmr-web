import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useVideoStore = defineStore("video", () => {
  const videos = ref<any[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  // এটা হবে apiClientPub
  const fetchVideos = async (limit = 0) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get(`/videos`, {
        params: {
          limit
        }
      });
      videos.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      videos.value = [];
    } finally {
      loading.value = false;
    }
  };

  // এটা হবে apiClientPub
  const fetchAllVideos = async (limit = 0) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get(`/all-videos`, {
        params: {
          limit
        }
      });
      videos.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      videos.value = [];
    } finally {
      loading.value = false;
    }
  };
  
  const fetchMyVideos = async (limit = 0) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get(`/my-videos`, {
        params: {
          limit
        }
      });
      videos.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      videos.value = [];
    } finally {
      loading.value = false;
    }
  };

  // এটা হবে apiClient
  const uploadVideo = async (videoData: FormData) => {
    try {
      await $apiClient.post("/videos", videoData, {
        headers: {
          ...{ "Content-Type": "multipart/form-data" },
        },
      });
      await fetchVideos();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  // এটা হবে apiClient
  const uploadMyVideo = async (videoData: FormData) => {
    try {
      await $apiClient.post("/my-videos", videoData, {
        headers: {
          ...{ "Content-Type": "multipart/form-data" },
        },
      });
      await fetchMyVideos();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };
  
  const saveVideoDetails = async (id: number, formData: FormData) => {
    try {
      formData.append("_method", "PUT"); // simulate PUT for Laravel

      await $apiClient.post(`/videos/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await fetchAllVideos();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const saveMyVideoDetails = async (id: number, formData: FormData) => {
    try {
      formData.append("_method", "PUT"); // simulate PUT for Laravel

      await $apiClient.post(`/my-videos/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      await fetchMyVideos();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  // এটা হবে apiClient
  const deleteVideo = async (videoId: number) => {
    try {
      await $apiClient.delete(`/videos/${videoId}`);
      await fetchVideos();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  return {
    videos,
    loading,
    error,
    fetchVideos,
    fetchAllVideos,
    fetchMyVideos,
    uploadVideo,
    uploadMyVideo,
    saveVideoDetails,
    saveMyVideoDetails,
    deleteVideo,
  };
});
