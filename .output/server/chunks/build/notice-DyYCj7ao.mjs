import { defineStore } from 'pinia';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { D as ref } from '../_/vue.mjs';

// app/stores/notice.ts
var useNoticeStore = defineStore("notice", () => {
	const notices = ref([]);
	const notice = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllNotices = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/notices");
			notices.value = response.data || [];
			return notices.value;
		} catch (err) {
			error.value = err.message;
			notices.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchPublishedNotices = async (limit = null) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/published-notices", { params: { limit } });
			notices.value = response.data || [];
			return notices.value;
		} catch (err) {
			error.value = err.message;
			notices.value = [];
			return [];
		} finally {
			loading.value = false;
		}
	};
	const fetchNotice = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get(`/notices/${id}`);
			notice.value = response.data || null;
		} catch (err) {
			error.value = err.message;
			notice.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createNotice = async (noticeData) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("title", noticeData.title);
			formData.append("description", noticeData.description);
			formData.append("publish_date", noticeData.publish_date);
			formData.append("type", noticeData.type);
			if (noticeData.file) formData.append("file", noticeData.file);
			await $apiClient.post("/notices", formData, { headers: { "Content-Type": "multipart/form-data" } });
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateNotice = async (id, noticeData) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("title", noticeData.title);
			formData.append("description", noticeData.description);
			formData.append("publish_date", noticeData.publish_date);
			formData.append("type", noticeData.type);
			if (noticeData.file) formData.append("file", noticeData.file);
			await $apiClient.post(`/notices/${id}?_method=PUT`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchNotice(id);
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteNotice = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.delete(`/notices/${id}`);
			await fetchAllNotices();
		} catch (err) {
			error.value = err.response?.data || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		notices,
		notice,
		loading,
		error,
		fetchAllNotices,
		fetchPublishedNotices,
		fetchNotice,
		createNotice,
		updateNotice,
		deleteNotice
	};
});

export { useNoticeStore as u };
//# sourceMappingURL=notice-DyYCj7ao.mjs.map
