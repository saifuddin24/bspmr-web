import { defineStore } from "pinia";
import { ref } from "vue";
import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";

export const useAddressStore = defineStore("address", () => {
  const divisions = ref<any[]>([]);
  const districts = ref<any[]>([]);
  const areas = ref<any[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { $apiClientPub }: { $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchDivisions = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/divisions");
      divisions.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      divisions.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchDistricts = async (divisionId: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/districts", {
        params: { division_id: divisionId },
      });
      districts.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      districts.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchAreas = async (districtId: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/areas", {
        params: { district_id: districtId },
      });
      areas.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      areas.value = [];
    } finally {
      loading.value = false;
    }
  };

  return {
    divisions,
    districts,
    areas,
    loading,
    error,
    fetchDivisions,
    fetchDistricts,
    fetchAreas,
  };
});
