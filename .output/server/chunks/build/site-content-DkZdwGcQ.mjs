import { defineStore } from 'pinia';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { D as ref } from '../_/vue.mjs';

// app/stores/site-content.ts
var useSiteContentStore = defineStore("site-content", () => {
	const content = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchSiteContent = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/settings");
			content.value = response.data || {};
			return content.value;
		} catch (err) {
			error.value = err.message;
			content.value = {};
			return {};
		} finally {
			loading.value = false;
		}
	};
	const fetchAdminContent = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/settings");
			content.value = response.data || {};
			return content.value;
		} catch (err) {
			error.value = err.message;
			content.value = {};
			return {};
		} finally {
			loading.value = false;
		}
	};
	const updateContent = async (payload) => {
		loading.value = true;
		error.value = null;
		try {
			const settings = Object.entries(payload).map(([name, value]) => ({
				name,
				value: value ?? null
			}));
			const response = await $apiClient.put("/settings", { settings });
			content.value = response.data?.data || response.data || {};
			return content.value;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		content,
		loading,
		error,
		fetchSiteContent,
		fetchAdminContent,
		updateContent
	};
});

export { useSiteContentStore as u };
//# sourceMappingURL=site-content-DkZdwGcQ.mjs.map
