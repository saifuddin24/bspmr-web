import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/event-abstract.ts
var useEventAbstractStore = defineStore("event-abstracts", () => {
	const abstract_responses = ref([]);
	const my_abstract_responses = ref([]);
	const abstract_response = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllAbstractResponse = async (eventId) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get(`/events/${eventId}/abstract-responses`);
			abstract_responses.value = response.data || [];
			return abstract_responses.value;
		} catch (err) {
			error.value = err.message;
			abstract_responses.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchMyAbstractResponse = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get(`/my-abstract-responses`);
			my_abstract_responses.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			my_abstract_responses.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchAbstractResponse = async (eventId, id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get(`/events/${eventId}/abstract-responses/${id}`);
			abstract_response.value = response.data || null;
		} catch (err) {
			error.value = err.message;
			abstract_response.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createAbstractResponse = async (eventId, articleData) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("title", articleData.title);
			if (articleData.description) formData.append("description", articleData.description);
			if (articleData.tags && Array.isArray(articleData.tags)) articleData.tags.forEach((tag) => {
				formData.append("tags[]", tag);
			});
			if (articleData.file) formData.append("file", articleData.file);
			await $apiClient.post(`/events/${eventId}/abstract-responses`, formData, { headers: { "Content-Type": "multipart/form-data" } });
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateAbstractResponse = async (eventId, id, articleData) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.put(`/events/${eventId}/abstract-responses/${id}`, articleData, { headers: { "Content-Type": "application/json" } });
			await fetchAbstractResponse(eventId, id);
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const uploadAbstractResponseFile = async (eventId, articleId, file) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("file", file);
			formData.append("event_abstract_response_id", articleId.toString());
			const response = await $apiClient.post(`/events/${eventId}/abstract-responses/upload`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			const articleIndex = abstract_responses.value.findIndex((a) => a.id === articleId);
			if (articleIndex !== -1) abstract_responses.value[articleIndex] = {
				...abstract_responses.value[articleIndex],
				file: response.data.fileUrl
			};
			return response.data;
		} catch (err) {
			error.value = err.message;
			console.error("File upload failed:", err.message);
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateStatus = async (eventId, id, status, note) => {
		try {
			loading.value = true;
			error.value = null;
			const { data } = await $apiClient.put(`/events/${eventId}/abstract-responses/${id}/status`, {
				status,
				note
			});
			const updated = data.abstract_response;
			abstract_responses.value = abstract_responses.value.map((a) => a.id === id ? updated : a);
			if (abstract_response.value?.id === id) abstract_response.value = updated;
			return data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteAbstractResponse = async (eventId, id) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.delete(`/events/${eventId}/abstract_responses/${id}`);
			await fetchAllAbstractResponse(eventId);
		} catch (err) {
			error.value = err.response?.data || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		abstract_responses,
		my_abstract_responses,
		abstract_response,
		loading,
		error,
		fetchAllAbstractResponse,
		fetchMyAbstractResponse,
		fetchAbstractResponse,
		createAbstractResponse,
		updateAbstractResponse,
		uploadAbstractResponseFile,
		updateStatus,
		deleteAbstractResponse
	};
});

export { useEventAbstractStore as u };
//# sourceMappingURL=event-abstract-re4euDrK.mjs.map
