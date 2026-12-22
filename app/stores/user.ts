import { defineStore } from "pinia";
import { ref } from "vue";
import type { AxiosInstance } from "axios";
import { useAuthStore } from "~/stores/auth";
import { useNuxtApp } from "#app";

export const useUserStore = defineStore("user", () => {
  const users = ref<any[]>([]);
  const currentUser = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const { $apiClient }: { $apiClient: AxiosInstance } = useNuxtApp();

  const fetchUsers = async (params = {}) => {
    loading.value = true;
    try {
      const response = await $apiClient.get("/users", {
        params: params,
      });
      users.value = response.data;
      return users.value;
    } catch (err: any) {
      error.value = err.message;
      return [];
    } finally {
      loading.value = false;
    }
  };

  const fetchUser = async (id: number) => {
    loading.value = true;
    try {
      const response = await $apiClient.get(`/users/${id}`);
      currentUser.value = response.data;
      return currentUser.value;
    } catch (err: any) {
      error.value = err.message;
      return null;
    } finally {
      loading.value = false;
    }
  };

  const createUser = async (userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    designation?: string;
    institute_id?: number;
    role?: string;
    password_confirmation?: string;
  }) => {
    loading.value = true;
    try {
      const response = await $apiClient.post("/users", userData);
      await fetchUsers();
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateUser = async (
    userId: number,
    userData: {
      name?: string;
      email?: string;
      phone?: string;
      designation?: string;
      institute_id?: number;
      password?: string;
      password_confirmation?: string;
      role?: string;
    }
  ) => {
    loading.value = true;
    try {
      const response = await $apiClient.put(`/users/${userId}`, userData);
      await fetchUsers();
      const authStore = useAuthStore();
      if (authStore.user && authStore.user.id === userId) {
        await authStore.fetchUser();
      }
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteUser = async (id: number) => {
    loading.value = true;
    try {
      const response = await $apiClient.delete(`/users/${id}`);
      await fetchUsers();
      const authStore = useAuthStore();
      if (authStore.user && authStore.user.id === id) {
        await authStore.logout();
      }
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const searchUserByPhone = async (phone: string) => {
    loading.value = true;
    try {
      const response = await $apiClient.get(`/users/search`, {
        params: { phone },
      });
      return response.data; // ইউজার পাওয়া গেলে রিটার্ন করবে
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      return null; // না পেলে null
    } finally {
      loading.value = false;
    }
  };

  const uploadUserPhoto = async (userId: number, file: File) => {
    loading.value = true;
    try {
      const formData = new FormData();
      formData.append("photo", file);

      const response = await $apiClient.post(
        `/users/${userId}/photo`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      await fetchUser(userId); // ছবির আপডেট দেখে নিতে চাইলে
      return response.data;
    } catch (err: any) {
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
    uploadUserPhoto,
  };
});
