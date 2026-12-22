import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useApplicationsStore = defineStore("applications", () => {
  const applications = ref<any[]>([]);
  const application = ref<any | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const { $apiClient } = useNuxtApp();

  // ✅ সব applications fetch
  const fetchAllApplications = async (params: object = {}) => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get("/applications", { params });

      // Nuxt hydration bug fix → সবসময় POJO clone করলাম
      applications.value = Array.isArray(data)
        ? JSON.parse(JSON.stringify(data))
        : Array.isArray(data?.data)
        ? JSON.parse(JSON.stringify(data.data))
        : [];
    } catch (err: any) {
      error.value = err.message || "Failed to load applications";
      applications.value = [];
    } finally {
      loading.value = false;
    }
  };

  // ✅ নিজের applications fetch
  const fetchMyApplications = async () => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get("/my-applications");
      applications.value = Array.isArray(data)
        ? JSON.parse(JSON.stringify(data))
        : [];
    } catch (err: any) {
      error.value = err.message || "Failed to load my applications";
      applications.value = [];
    } finally {
      loading.value = false;
    }
  };

  // ✅ Single application fetch
  const fetchApplication = async (id: number) => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get(`/applications/${id}`);
      application.value = data ?? null;
    } catch (err: any) {
      error.value = err.message || "Failed to load application";
      application.value = null;
    } finally {
      loading.value = false;
    }
  };

  // ✅ Create application
  const createApplication = async (formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post("/applications", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (err: any) {
      error.value = err.message || "Failed to create application";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // ✅ Update application
  const updateApplication = async (id: number, formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post(`/applications/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchApplication(id);
    } catch (err: any) {
      error.value = err.message || "Failed to update application";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // ✅ Delete application
  const deleteApplication = async (id: number) => {
    try {
      loading.value = true;
      await $apiClient.delete(`/applications/${id}`);
      // refresh list
      await fetchAllApplications();
    } catch (err: any) {
      error.value = err.message || "Failed to delete application";
      throw err;
    } finally {
      loading.value = false;
    }
  };
  const updateApplicationStatus = async (id: number, status: string) => {
    console.log(56);
    
    try {
      await $apiClient.patch(`/applications/${id}/status`, { status })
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
    updateApplicationStatus,
  };
});
