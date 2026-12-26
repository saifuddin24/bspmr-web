import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/registration-category.ts
var useRegistrationCategoryStore = defineStore("category", () => {
	const categories = ref([]);
	const category = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient } = useNuxtApp();
	const fetchRegistrationCategories = async (eventId) => {
		loading.value = true;
		try {
			const response = await $apiClient.get(`/events/${eventId}/registration-categories`);
			categories.value = response.data?.categories || [];
			return categories.value;
		} catch (err) {
			error.value = err.message;
			return [];
		} finally {
			loading.value = false;
		}
	};
	const fetchRegistrationCategory = async (eventId, categoryId) => {
		loading.value = true;
		try {
			const response = await $apiClient.get(`/events/${eventId}/registration-categories/${categoryId}`);
			category.value = response.data?.category;
			return category.value;
		} catch (err) {
			error.value = err.message;
			return [];
		} finally {
			loading.value = false;
		}
	};
	const createRegistrationCategory = async (eventId, registrationCategoryData) => {
		loading.value = true;
		try {
			const response = await $apiClient.post(`/events/${eventId}/registration-categories`, registrationCategoryData);
			await fetchRegistrationCategories(eventId);
			return response;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateRegistrationCategory = async (eventId, registrationCategoryId, registrationCategoryData) => {
		loading.value = true;
		try {
			const response = await $apiClient.put(`/events/${eventId}/registration-categories/${registrationCategoryId}`, registrationCategoryData);
			await fetchRegistrationCategories(eventId);
			return response;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteRegistrationCategory = async (eventId, id, name) => {
		loading.value = true;
		try {
			const response = await $apiClient.delete(`/events/${eventId}/registration-categories/${id}`, { params: { name } });
			await fetchRegistrationCategories(eventId);
			return response;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		categories,
		category,
		loading,
		error,
		fetchRegistrationCategories,
		fetchRegistrationCategory,
		createRegistrationCategory,
		updateRegistrationCategory,
		deleteRegistrationCategory
	};
});

export { useRegistrationCategoryStore as u };
//# sourceMappingURL=registration-category-C4RTE6ok.mjs.map
