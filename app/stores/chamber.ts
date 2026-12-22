import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";
import type { Area, District, Division } from "~/libs/interfaces/address";

export interface Chamber {
  id: number;
  member_id: number;
  chamber_name: string;
  institute: string;
  division_id: number | null;
  district_id: number | null;
  area_id: number | null;
  schedule: string;
  serial_contact: string;
  division?: Division;
  district?: District;
  area?: Area;
  doctor?: {
    name: string;
    photo?: string;
    designation: string;
    institute: string;
  } | null;
}

export const useChamberStore = defineStore("chamber", () => {
  const chambers = ref<Chamber[]>([]);
  const chamber = ref<Chamber | null>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { $apiClient }: { $apiClient: AxiosInstance } = useNuxtApp();

  // Add this new function to fetch physiatrists
  const findPhysiatrists = async (filters: {
    division_id?: number;
    district_id?: number;
    area_id?: number;
  }) => {
    try {
      loading.value = true;
      error.value = null;
      const response = await $apiClient.get("/find-physiatrist", {
        params: filters,
      });
      chambers.value = response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createChamber = async (chamberData: Chamber) => {
    try {
      await $apiClient.post("/chambers", chamberData);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const updateChamber = async (id: number, chamberData: Partial<Chamber>) => {
    try {
      await $apiClient.put(`/chambers/${id}`, chamberData);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const deleteChamber = async (id: number) => {
    try {
      await $apiClient.delete(`/chambers/${id}`);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  return {
    chambers,
    chamber,
    loading,
    error,
    findPhysiatrists,
    createChamber,
    updateChamber,
    deleteChamber,
  };
});
