import { defineStore } from 'pinia';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { D as ref } from '../_/vue.mjs';

// app/stores/gallery.ts
var useGalleryStore = defineStore("gallery", () => {
	const photos = ref([]);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchGalleries = async (params = {}) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/galleries", { params });
			const incoming = response?.data?.galleryPhotos ?? response?.data?.photos ?? response?.data?.galleries ?? response?.data?.data ?? response?.data ?? [];
			const plain = JSON.parse(JSON.stringify(Array.isArray(incoming) ? incoming : []));
			photos.value = plain;
			return plain;
		} catch (err) {
			error.value = err?.message || "Failed to fetch galleries";
			photos.value = [];
			return [];
		} finally {
			loading.value = false;
		}
	};
	const uploadPhoto = async (photoData) => {
		await $apiClient.post("/galleries", photoData, { headers: { "Content-Type": "multipart/form-data" } });
		await fetchGalleries();
	};
	const updatePhotoDetails = async (photoId, payload) => {
		await $apiClient.put(`/galleries/${photoId}`, payload);
		await fetchGalleries();
	};
	const deletePhoto = async (photoId) => {
		await $apiClient.delete(`/galleries/${photoId}`);
		await fetchGalleries();
	};
	return {
		photos,
		loading,
		error,
		fetchGalleries,
		uploadPhoto,
		updatePhotoDetails,
		deletePhoto
	};
});

export { useGalleryStore as u };
//# sourceMappingURL=gallery-Bud07rvt.mjs.map
