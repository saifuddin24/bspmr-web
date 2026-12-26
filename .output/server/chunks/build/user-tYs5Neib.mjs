import { defineStore } from 'pinia';
import { u as useNuxtApp, c as useAuthStore } from '../virtual/entry.mjs';
import { D as ref } from '../_/vue.mjs';

// app/stores/user.ts
var useUserStore = defineStore("user", () => {
	const users = ref([]);
	const currentUser = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient } = useNuxtApp();
	const fetchUsers = async (params = {}) => {
		loading.value = true;
		try {
			const response = await $apiClient.get("/users", { params });
			users.value = response.data;
			return users.value;
		} catch (err) {
			error.value = err.message;
			return [];
		} finally {
			loading.value = false;
		}
	};
	const fetchUser = async (id) => {
		loading.value = true;
		try {
			const response = await $apiClient.get(`/users/${id}`);
			currentUser.value = response.data;
			return currentUser.value;
		} catch (err) {
			error.value = err.message;
			return null;
		} finally {
			loading.value = false;
		}
	};
	const createUser = async (userData) => {
		loading.value = true;
		try {
			const response = await $apiClient.post("/users", userData);
			await fetchUsers();
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateUser = async (userId, userData) => {
		loading.value = true;
		try {
			const response = await $apiClient.put(`/users/${userId}`, userData);
			await fetchUsers();
			const authStore = useAuthStore();
			if (authStore.user && authStore.user.id === userId) await authStore.fetchUser();
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteUser = async (id) => {
		loading.value = true;
		try {
			const response = await $apiClient.delete(`/users/${id}`);
			await fetchUsers();
			const authStore = useAuthStore();
			if (authStore.user && authStore.user.id === id) await authStore.logout();
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const searchUserByPhone = async (phone) => {
		loading.value = true;
		try {
			return (await $apiClient.get(`/users/search`, { params: { phone } })).data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			return null;
		} finally {
			loading.value = false;
		}
	};
	const uploadUserPhoto = async (userId, file) => {
		loading.value = true;
		try {
			const formData = new FormData();
			formData.append("photo", file);
			const response = await $apiClient.post(`/users/${userId}/photo`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchUser(userId);
			return response.data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		users,
		currentUser,
		loading,
		error,
		fetchUsers,
		fetchUser,
		createUser,
		updateUser,
		deleteUser,
		searchUserByPhone,
		uploadUserPhoto
	};
});

export { useUserStore as u };
//# sourceMappingURL=user-tYs5Neib.mjs.map
