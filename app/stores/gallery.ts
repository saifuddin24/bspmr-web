// stores/gallery.ts
import { defineStore } from "pinia";
import { ref } from "vue";
import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";

export const useGalleryStore = defineStore("gallery", () => {
  const photos = ref<any[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  // ✅ Always return PLAIN array for SSR-safe useAsyncData payload
  const fetchGalleries = async (
    params: Record<string, any> = {},
  ): Promise<any[]> => {
    loading.value = true;
    error.value = null;

    try {
      const response = await $apiClientPub.get("/galleries", { params });

      const incoming =
        response?.data?.galleryPhotos ??
        response?.data?.photos ??
        response?.data?.galleries ??
        response?.data?.data ??
        response?.data ??
        [];

      const normalized = Array.isArray(incoming) ? incoming : [];

      // ✅ plain JSON (no proxy / no prototype weirdness)
      const plain: any[] = JSON.parse(JSON.stringify(normalized));

      photos.value = plain;
      return plain;
    } catch (err: any) {
      error.value = err?.message || "Failed to fetch galleries";
      photos.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  const uploadPhoto = async (photoData: FormData) => {
    await $apiClient.post("/galleries", photoData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    await fetchGalleries();
  };

  const updatePhotoDetails = async (photoId: number, payload: any) => {
    await $apiClient.put(`/galleries/${photoId}`, payload);
    await fetchGalleries();
  };

  const deletePhoto = async (photoId: number) => {
    await $apiClient.delete(`/galleries/${photoId}`);
    await fetchGalleries();
  };

  return {
    photos,
    loading,
    error,
    fetchGalleries,
    uploadPhoto,
    updatePhotoDetails,
    deletePhoto,
  };
});
