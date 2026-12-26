import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/ec-committee.ts
var useEcCommitteeStore = defineStore("ec-committees", () => {
	const committeeList = ref([]);
	const singleCommittee = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllCommittees = async () => {
		try {
			loading.value = true;
			const response = await $apiClient.get("/ec-committees");
			committeeList.value = response.data || [];
		} catch (err) {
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
		} catch (err) {
			error.value = err.message;
			committeeList.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchSingleCommittee = async (id) => {
		try {
			loading.value = true;
			const response = await $apiClient.get(`/ec-committees/${id}`);
			singleCommittee.value = response.data || null;
		} catch (err) {
			error.value = err.message;
			singleCommittee.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createCommittee = async (payload) => {
		try {
			loading.value = true;
			const response = await $apiClient.post("/ec-committees", payload);
			await fetchAllCommittees();
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateCommittee = async (id, payload) => {
		try {
			loading.value = true;
			const response = await $apiClient.put(`/ec-committees/${id}`, payload);
			await fetchAllCommittees();
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteCommittee = async (id) => {
		try {
			loading.value = true;
			await $apiClient.delete(`/ec-committees/${id}`);
			await fetchAllCommittees();
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updatePriorities = async () => {
		try {
			return await $apiClient.post("/ec-committees/update-priorities", { committees: committeeList.value.map((c) => ({
				id: c.id,
				priority: c.priority
			})) });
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
		updatePriorities
	};
});

export { useEcCommitteeStore as u };
//# sourceMappingURL=ec-committee-B0XTxBqr.mjs.map
