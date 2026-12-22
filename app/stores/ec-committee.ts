import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useEcCommitteeStore = defineStore("ec-committees", () => {
  const committeeList = ref<any[]>([]);
  const singleCommittee = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllCommittees = async () => {
    try {
      loading.value = true;
      const response = await $apiClient.get("/ec-committees");
      committeeList.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      committeeList.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchEcCommitteeMembers = async () => {
    try {
      loading.value = true;
      const response = await $apiClientPub.get("/ec-committee-members");
      committeeList.value = response.data || [];
    } catch (err: any) {
      error.value = err.message;
      committeeList.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchSingleCommittee = async (id: number) => {
    try {
      loading.value = true;
      const response = await $apiClient.get(`/ec-committees/${id}`);
      singleCommittee.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      singleCommittee.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createCommittee = async (payload: {
    post: string;
    member_infos: any[];
    priority?: number;
  }) => {
    try {
      loading.value = true;
      const response = await $apiClient.post("/ec-committees", payload);
      await fetchAllCommittees();
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateCommittee = async (
    id: number,
    payload: {
      post: string;
      member_infos: any[];
      priority?: number;
    }
  ) => {
    try {
      loading.value = true;
      const response = await $apiClient.put(`/ec-committees/${id}`, payload);
      await fetchAllCommittees();
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteCommittee = async (id: number) => {
    try {
      loading.value = true;
      await $apiClient.delete(`/ec-committees/${id}`);
      await fetchAllCommittees();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updatePriorities = async () => {
    try {
      const response = await $apiClient.post("/ec-committees/update-priorities", {
        committees: committeeList.value.map((c) => ({
          id: c.id,
          priority: c.priority,
        })),
      });
      return response;
    } catch (e) {
      console.error("Priority update failed", e);
      return response;
    }
  };

  return {
    committeeList,
    singleCommittee,
    loading,
    error,
    fetchAllCommittees,
    fetchEcCommitteeMembers,
    fetchSingleCommittee,
    createCommittee,
    updateCommittee,
    deleteCommittee,
    updatePriorities,
  };
});
