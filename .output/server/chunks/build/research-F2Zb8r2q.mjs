import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/research.ts
var useResearchStore = defineStore("research", () => {
	const researches = ref([]);
	const researchAuthors = ref([]);
	const research = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllResearches = async (params = {}) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/researches", { params });
			const incoming = response?.data?.researches ?? response?.data?.data ?? response?.data ?? [];
			researches.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			return researches.value;
		} catch (err) {
			error.value = err.message;
			researches.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchAuthors = async () => {
		try {
			loading.value = true;
			const response = await $apiClient.get(`/research-authors`);
			const incoming = response?.data?.authors ?? response?.data?.data ?? response?.data ?? [];
			researchAuthors.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
		} catch (err) {
			error.value = err.message;
			researchAuthors.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchPublishedResearches = async (limit = null, params = {}) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/published-researches", { params: {
				limit,
				...params
			} });
			const incoming = response?.data?.researches ?? response?.data?.data ?? response?.data ?? [];
			researches.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
		} catch (err) {
			error.value = err.message;
			researches.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchMyResearches = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/my-researches");
			const incoming = response?.data?.researches ?? response?.data?.data ?? response?.data ?? [];
			researches.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
		} catch (err) {
			error.value = err.message;
			researches.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchResearch = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get(`/researches/${id}`);
			research.value = response.data || null;
		} catch (err) {
			error.value = err.message;
			research.value = null;
		} finally {
			loading.value = false;
		}
	};
	const fetchResearchByMember = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get(`/researches-by-member/${id}`);
			research.value = response.data || null;
		} catch (err) {
			error.value = err.message;
			research.value = null;
		} finally {
			loading.value = false;
		}
	};
	const fetchResearchCategories = async () => {
		loading.value = true;
		try {
			return (await $apiClientPub.get("/research-categories")).data;
		} catch (err) {
			error.value = err.message;
			return [];
		} finally {
			loading.value = false;
		}
	};
	const createResearch = async (data) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("title", data.title);
			if (data.description) formData.append("description", data.description);
			if (data.category) formData.append("category", data.category);
			if (data.tags && Array.isArray(data.tags)) data.tags.forEach((tag) => formData.append("tags[]", tag));
			if (data.publish_info && typeof data.publish_info === "object") Object.entries(data.publish_info).forEach(([key, val]) => formData.append(`publish_info[${key}]`, String(val)));
			if (data.file) formData.append("file", data.file);
			await $apiClient.post("/researches-by-member", formData, { headers: { "Content-Type": "multipart/form-data" } });
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateResearch = async (id, data) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("title", data.title);
			if (data.description) formData.append("description", data.description);
			if (data.category) formData.append("category", data.category);
			if (data.tags && Array.isArray(data.tags)) data.tags.forEach((tag) => formData.append("tags[]", tag));
			if (data.publish_info && typeof data.publish_info === "object") Object.entries(data.publish_info).forEach(([key, val]) => formData.append(`publish_info[${key}]`, String(val)));
			if (data.file && data.file instanceof File) formData.append("file", data.file);
			await $apiClient.post(`/researches-by-member/${id}?_method=PUT`, formData, { headers: { "Content-Type": "multipart/form-data" } });
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateStatus = async (id, status) => {
		try {
			loading.value = true;
			error.value = null;
			const { data } = await $apiClient.put(`/researches/${id}/status`, { status });
			const updated = data.data;
			researches.value = researches.value.map((r) => r.id === id ? updated : r);
			if (research.value?.id === id) research.value = updated;
			return data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteResearch = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.delete(`/researches/${id}`);
			await fetchAllResearches();
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		researches,
		researchAuthors,
		research,
		loading,
		error,
		fetchAllResearches,
		fetchPublishedResearches,
		fetchAuthors,
		fetchMyResearches,
		fetchResearch,
		fetchResearchByMember,
		fetchResearchCategories,
		createResearch,
		updateResearch,
		updateStatus,
		deleteResearch
	};
});

export { useResearchStore as u };
//# sourceMappingURL=research-F2Zb8r2q.mjs.map
