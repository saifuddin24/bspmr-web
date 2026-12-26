import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/membership-fee.ts
var useMembershipFeeStore = defineStore("membership-fee", () => {
	const membershipFees = ref([]);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchMembershipFees = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/membership-fees");
			membershipFees.value = response.data ?? [];
			console.log("Fetched membership fees:", membershipFees.value);
			return membershipFees.value;
		} catch (err) {
			error.value = err.message;
			membershipFees.value = [];
			return [];
		} finally {
			loading.value = false;
		}
	};
	const updateMembershipFee = async (id, fee) => {
		loading.value = true;
		error.value = null;
		try {
			const updated = (await $apiClient.put(`/membership-fees/${id}`, { fee })).data.membership_fee;
			const idx = membershipFees.value.findIndex((f) => f.id === id);
			if (idx !== -1) membershipFees.value[idx] = updated;
			return updated;
		} catch (err) {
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
		updateMembershipFee
	};
});

export { useMembershipFeeStore as u };
//# sourceMappingURL=membership-fee-ByY3mGYS.mjs.map
