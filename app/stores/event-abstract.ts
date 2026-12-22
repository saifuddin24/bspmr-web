import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useEventAbstractStore = defineStore("event-abstracts", () => {
  const abstract_responses = ref<any[]>([]);
  const my_abstract_responses = ref<any[]>([]);
  const abstract_response = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllAbstractResponse = async (eventId: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get(
        `/events/${eventId}/abstract-responses`
      );
      abstract_responses.value = response.data || [];
      return abstract_responses.value;
    } catch (err: any) {
      error.value = err.message;
      abstract_responses.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchMyAbstractResponse = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get(`/my-abstract-responses`);
      my_abstract_responses.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      my_abstract_responses.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchAbstractResponse = async (eventId: number, id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get(
        `/events/${eventId}/abstract-responses/${id}`
      );
      abstract_response.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      abstract_response.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createAbstractResponse = async (eventId: number, articleData: any) => {
    loading.value = true;
    error.value = null;

    try {
      const formData = new FormData();
      formData.append("title", articleData.title);
      if (articleData.description) {
        formData.append("description", articleData.description);
      }
      if (articleData.tags && Array.isArray(articleData.tags)) {
        articleData.tags.forEach((tag: string) => {
          formData.append("tags[]", tag);
        });
      }
      if (articleData.file) {
        formData.append("file", articleData.file);
      }

      await $apiClient.post(`/events/${eventId}/abstract-responses`, formData, {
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

  const updateAbstractResponse = async (
    eventId: number,
    id: number,
    articleData: any
  ) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.put(
        `/events/${eventId}/abstract-responses/${id}`,
        articleData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      await fetchAbstractResponse(eventId, id); // Refresh the abstract_response after update
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const uploadAbstractResponseFile = async (
    eventId: number,
    articleId: number,
    file: File
  ) => {
    loading.value = true;
    error.value = null;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("event_abstract_response_id", articleId.toString());

      const response = await $apiClient.post(
        `/events/${eventId}/abstract-responses/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // Update the specific abstract_response in the abstract_responses array
      const articleIndex = abstract_responses.value.findIndex(
        (a) => a.id === articleId
      );
      if (articleIndex !== -1) {
        abstract_responses.value[articleIndex] = {
          ...abstract_responses.value[articleIndex],
          file: response.data.fileUrl, // assuming your API returns the file URL
        };
      }
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      console.error("File upload failed:", err.message);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateStatus = async (
    eventId: number,
    id: number,
    status: string,
    note?: string
  ) => {
    try {
      loading.value = true;
      error.value = null;

      const { data } = await $apiClient.put(
        `/events/${eventId}/abstract-responses/${id}/status`,
        {
          status,
          note,
        }
      );

      const updated = data.abstract_response;
      abstract_responses.value = abstract_responses.value.map((a) =>
        a.id === id ? updated : a
      );
      if (abstract_response.value?.id === id) abstract_response.value = updated;

      return data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteAbstractResponse = async (eventId: number, id: number) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.delete(`/events/${eventId}/abstract_responses/${id}`);
      await fetchAllAbstractResponse(eventId);
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    abstract_responses,
    my_abstract_responses,
    abstract_response,
    loading,
    error,
    fetchAllAbstractResponse,
    fetchMyAbstractResponse,
    fetchAbstractResponse,
    createAbstractResponse,
    updateAbstractResponse,
    uploadAbstractResponseFile,
    updateStatus,
    deleteAbstractResponse,
  };
});
