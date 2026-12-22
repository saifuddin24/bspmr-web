import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface MembershipFee {
  id: number;
  member_type: string;
  fee: number;
  updated_at: string | null;
  edit_histories: any[] | null;
}

export const useMembershipFeeStore = defineStore("membership-fee", () => {
  const membershipFees = ref<MembershipFee[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { $apiClient, $apiClientPub }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } =
    useNuxtApp();

  const fetchMembershipFees = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/membership-fees");
      membershipFees.value = response.data ?? [];
      console.log("Fetched membership fees:", membershipFees.value);
      return membershipFees.value;
    } catch (err: any) {
      error.value = err.message;
      membershipFees.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  const updateMembershipFee = async (id: number, fee: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.put(`/membership-fees/${id}`, { fee });
      const updated = response.data.membership_fee;
      const idx = membershipFees.value.findIndex((f) => f.id === id);
      if (idx !== -1) membershipFees.value[idx] = updated;
      return updated;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    membershipFees,
    loading,
    error,
    fetchMembershipFees,
    updateMembershipFee,
  };
});
