import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useRegistrationCategoryStore = defineStore("category", () => {
  const categories = ref<any[]>([]);
  const category = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { $apiClient }: { $apiClient: AxiosInstance } = useNuxtApp();

  const fetchRegistrationCategories = async (eventId: number) => {
    loading.value = true;
    try {
      const response = await $apiClient.get(
        `/events/${eventId}/registration-categories`
      );
      categories.value = response.data?.categories || [];

      // console.log({ cats: response.data?.categories || [] });
      return categories.value;
    } catch (err: any) {
      error.value = err.message;
      return [];
    } finally {
      loading.value = false;
    }
  };

  const fetchRegistrationCategory = async (
    eventId: number,
    categoryId: number
  ) => {
    loading.value = true;
    try {
      const response = await $apiClient.get(
        `/events/${eventId}/registration-categories/${categoryId}`
      );
      category.value = response.data?.category;
      return category.value;
    } catch (err: any) {
      error.value = err.message;
      return [];
    } finally {
      loading.value = false;
    }
  };

  const createRegistrationCategory = async (
    eventId: number,
    registrationCategoryData: {
      name: string;
      registration_fee: number;
      registration_currency: number;
    }
  ) => {
    loading.value = true;
    try {
      const response = await $apiClient.post(
        `/events/${eventId}/registration-categories`,
        registrationCategoryData
      );
      await fetchRegistrationCategories(eventId);
      return response;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateRegistrationCategory = async (
    eventId: number,
    registrationCategoryId: number,
    registrationCategoryData: {
      name: string;
      registration_fee: number;
      registration_currency: number;
    }
  ) => {
    loading.value = true;
    try {
      const response = await $apiClient.put(
        `/events/${eventId}/registration-categories/${registrationCategoryId}`,
        registrationCategoryData
      );
      await fetchRegistrationCategories(eventId);

      return response;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteRegistrationCategory = async (
    eventId: number,
    id: number,
    name: string
  ) => {
    loading.value = true;
    try {
      const response = await $apiClient.delete(
        `/events/${eventId}/registration-categories/${id}`,
        { params: { name } }
      );
      await fetchRegistrationCategories(eventId);

      return response;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    categories,
    category,
    loading,
    error,
    fetchRegistrationCategories,
    fetchRegistrationCategory,
    createRegistrationCategory,
    updateRegistrationCategory,
    deleteRegistrationCategory,
  };
});
