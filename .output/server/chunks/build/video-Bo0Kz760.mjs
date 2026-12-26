import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/video.ts
var useVideoStore = defineStore("video", () => {
	const videos = ref([]);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchVideos = async (limit = 0) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get(`/videos`, { params: { limit } });
			videos.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			videos.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchAllVideos = async (limit = 0) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get(`/all-videos`, { params: { limit } });
			videos.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			videos.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchMyVideos = async (limit = 0) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get(`/my-videos`, { params: { limit } });
			videos.value = response.data || [];
		} catch (err) {
			error.value = err.message;
			videos.value = [];
		} finally {
			loading.value = false;
		}
	};
	const uploadVideo = async (videoData) => {
		try {
			await $apiClient.post("/videos", videoData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchVideos();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const uploadMyVideo = async (videoData) => {
		try {
			await $apiClient.post("/my-videos", videoData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchMyVideos();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const saveVideoDetails = async (id, formData) => {
		try {
			formData.append("_method", "PUT");
			await $apiClient.post(`/videos/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchAllVideos();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const saveMyVideoDetails = async (id, formData) => {
		try {
			formData.append("_method", "PUT");
			await $apiClient.post(`/my-videos/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchMyVideos();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const deleteVideo = async (videoId) => {
		try {
			await $apiClient.delete(`/videos/${videoId}`);
			await fetchVideos();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	return {
		videos,
		loading,
		error,
		fetchVideos,
		fetchAllVideos,
		fetchMyVideos,
		uploadVideo,
		uploadMyVideo,
		saveVideoDetails,
		saveMyVideoDetails,
		deleteVideo
	};
});

export { useVideoStore as u };
//# sourceMappingURL=video-Bo0Kz760.mjs.map
