import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useAcademicActivitiesStore = defineStore(
  "academic-activities",
  () => {
    const academicActivitiesList = ref<any[]>([]);
    const academicActivities = ref<any>(null);
    const activityCategories = ref<any>(null);
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);
    const { $router } = useNuxtApp();

    const {
      $apiClient,
      $apiClientPub,
    }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } =
      useNuxtApp();

    const fetchAllAcademicActivities = async (params : object = {}) => {
      try {
        loading.value = true;
        const response = await $apiClientPub.get("/academic-activities", {
          params
        });
        academicActivitiesList.value = response.data || [];
      } catch (err: any) {
        error.value = err.message;
        academicActivitiesList.value = [];
      } finally {
        loading.value = false;
      }
    };

    const fetchMyAcademicActivities = async () => {
      try {
        loading.value = true;
        const response = await $apiClient.get("/my-academic-activities");
        academicActivitiesList.value = response.data || [];
      } catch (err: any) {
        error.value = err.message;
        academicActivitiesList.value = [];
      } finally {
        loading.value = false;
      }
    };

    const fetchPublishedAcademicActivities = async (params = {}) => {
      try {
        loading.value = true;
        const response = await $apiClientPub.get(
          "/published-academic-activities",
          params
        );
        academicActivitiesList.value = response.data || [];
      } catch (err: any) {
        error.value = err.message;
        academicActivitiesList.value = [];
      } finally {
        loading.value = false;
      }
    };

    const fetchAcademicActivities = async (id: number) => {
      try {
        loading.value = true;
        const response = await $apiClientPub.get(`/academic-activities/${id}`);
        academicActivities.value = response.data || null;
      } catch (err: any) {
        error.value = err.message;
        academicActivities.value = null;
      } finally {
        loading.value = false;
      }
    };

    const fetchAcademicActivitiesByMember = async (id: number) => {
      try {
        loading.value = true;
        const response = await $apiClient.get(
          `/academic-activities-by-member/${id}`
        );

        academicActivities.value = response.data || null;
      } catch (err: any) {
        if (err.status === 401) {
          $router.push("/my-activities/academic-activity");
        }

        error.value = err.message;
        academicActivities.value = null;
      } finally {
        loading.value = false;
      }
    };

    const fetchAcademicActivityCategories = async () => {
      try {
        loading.value = true;
        const response = await $apiClient.get(`/academic-activity-categories`);
        activityCategories.value = response.data || null;
      } catch (err: any) {
        error.value = err.message;
        activityCategories.value = null;
      } finally {
        loading.value = false;
      }
    };

    const createAcademicActivities = async (formData: FormData) => {
      try {
        loading.value = true;
        await $apiClient.post("/academic-activities", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const createAcademicActivitiesByMember = async (formData: FormData) => {
      try {
        loading.value = true;
        await $apiClient.post("/academic-activities-by-member", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const updateAcademicActivities = async (id: number, formData: FormData) => {
      try {
        loading.value = true;
        await $apiClient.post(
          `/academic-activities/${id}?_method=PUT`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        await fetchAcademicActivities(id);
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const updateAcademicActivitiesByMember = async (
      id: number,
      formData: FormData
    ) => {
      try {
        loading.value = true;
        await $apiClient.post(
          `/academic-activities-by-member/${id}?_method=PUT`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        await fetchAcademicActivities(id);
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const updateStatus = async (
      id: number,
      status: "Pending" | "Published" | "Archived" | "Rejected"
    ) => {
      loading.value = true;
      error.value = null;

      try {
        const response = await $apiClient.put(
          `/academic-activities/${id}/status`,
          {
            status,
          }
        );

        const updated = response.data.academicactivity;
        const index = academicActivitiesList.value.findIndex(
          (a) => a.id === id
        );
        if (index !== -1) {
          academicActivitiesList.value[index] = updated;
        }
        if (academicActivities.value?.id === id) {
          academicActivities.value = updated;
        }

        return response.data;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const deleteAcademicActivities = async (id: number) => {
      try {
        loading.value = true;
        await $apiClient.delete(`/academic-activities/${id}`);
        await fetchAllAcademicActivities();
      } catch (err: any) {
        error.value = err.response?.data || err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    return {
      academicActivitiesList,
      activityCategories,
      academicActivities,
      loading,
      error,
      fetchAllAcademicActivities,
      fetchAcademicActivityCategories,
      fetchMyAcademicActivities,
      fetchPublishedAcademicActivities,
      fetchAcademicActivities,
      fetchAcademicActivitiesByMember,
      createAcademicActivities,
      createAcademicActivitiesByMember,
      updateAcademicActivities,
      updateAcademicActivitiesByMember,
      updateStatus,
      deleteAcademicActivities,
    };
  }
);
