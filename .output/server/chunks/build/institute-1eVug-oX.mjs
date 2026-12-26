import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/institute.ts
var useInstituteStore = defineStore("institute", () => {
	const institutes = ref([]);
	const institute = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchInstitutes = async (params = {}) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/institutes", { params });
			institutes.value = response.data || [];
		} catch (err) {
			error.value = err.message || "Failed to fetch institutes";
			institutes.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchActiveInstitutes = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/active-institutes");
			institutes.value = JSON.parse(JSON.stringify(response.data || []));
		} catch (err) {
			error.value = err.message || "Failed to fetch institutes";
			institutes.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchInstitute = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get(`/institutes/${id}`);
			institute.value = response.data;
		} catch (err) {
			error.value = err.message || "Failed to fetch institute";
			institute.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createInstitute = async (instituteData) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.post("/institutes", instituteData);
			await fetchInstitutes();
			return response.data;
		} catch (err) {
			error.value = err.response?.data || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateInstitute = async (id, instituteData) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.put(`/institutes/${id}`, instituteData);
			await fetchInstitutes();
			return response.data;
		} catch (err) {
			error.value = err.response?.data || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteInstitute = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.delete(`/institutes/${id}`);
			await fetchInstitutes();
		} catch (err) {
			error.value = err.response?.data || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		institutes,
		institute,
		loading,
		error,
		fetchInstitutes,
		fetchActiveInstitutes,
		fetchInstitute,
		createInstitute,
		updateInstitute,
		deleteInstitute
	};
});

export { useInstituteStore as u };
//# sourceMappingURL=institute-1eVug-oX.mjs.map
