import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/application.ts
var useApplicationsStore = defineStore("applications", () => {
	const applications = ref([]);
	const application = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient } = useNuxtApp();
	const fetchAllApplications = async (params = {}) => {
		try {
			loading.value = true;
			const { data } = await $apiClient.get("/applications", { params });
			applications.value = Array.isArray(data) ? JSON.parse(JSON.stringify(data)) : Array.isArray(data?.data) ? JSON.parse(JSON.stringify(data.data)) : [];
		} catch (err) {
			error.value = err.message || "Failed to load applications";
			applications.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchMyApplications = async () => {
		try {
			loading.value = true;
			const { data } = await $apiClient.get("/my-applications");
			applications.value = Array.isArray(data) ? JSON.parse(JSON.stringify(data)) : [];
		} catch (err) {
			error.value = err.message || "Failed to load my applications";
			applications.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchApplication = async (id) => {
		try {
			loading.value = true;
			const { data } = await $apiClient.get(`/applications/${id}`);
			application.value = data ?? null;
		} catch (err) {
			error.value = err.message || "Failed to load application";
			application.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createApplication = async (formData) => {
		try {
			loading.value = true;
			await $apiClient.post("/applications", formData, { headers: { "Content-Type": "multipart/form-data" } });
		} catch (err) {
			error.value = err.message || "Failed to create application";
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateApplication = async (id, formData) => {
		try {
			loading.value = true;
			await $apiClient.post(`/applications/${id}?_method=PUT`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchApplication(id);
		} catch (err) {
			error.value = err.message || "Failed to update application";
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteApplication = async (id) => {
		try {
			loading.value = true;
			await $apiClient.delete(`/applications/${id}`);
			await fetchAllApplications();
		} catch (err) {
			error.value = err.message || "Failed to delete application";
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateApplicationStatus = async (id, status) => {
		console.log(56);
		try {
			await $apiClient.patch(`/applications/${id}/status`, { status });
		} catch (err) {
			throw err;
		}
	};
	return {
		applications,
		application,
		loading,
		error,
		fetchAllApplications,
		fetchMyApplications,
		fetchApplication,
		createApplication,
		updateApplication,
		deleteApplication,
		updateApplicationStatus
	};
});

export { useApplicationsStore as u };
//# sourceMappingURL=application-COvMLM6f.mjs.map
