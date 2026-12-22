import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useEventRegistrationStore = defineStore(
  "eventRegistration",
  () => {
    const registrations = ref<any[]>([]);
    const registrationCategories = ref<any[]>([]);
    const registration = ref<any>(null);
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);

    const { $apiClient }: { $apiClient: AxiosInstance } = useNuxtApp();

    const fetchRegistrations = async (
      eventId: any,
      params: object = {},
      page: number = 1,
    ) => {
      loading.value = true;
      try {
        const res = await $apiClient.get(`/events/${eventId}/registrations`, {
          params: { page, ...params },
        });

        const incoming =
          res?.data?.registrations ?? res?.data?.data ?? res?.data ?? [];
        if (process.dev && !Array.isArray(incoming)) {
          console.warn("[eventRegistration] registrations not array", incoming);
        }
        registrations.value = Array.isArray(incoming)
          ? JSON.parse(JSON.stringify(incoming))
          : [];
        error.value = null;
        return registrations.value;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const fetchRegistrationCategories = async (
      eventId: any,
      params: object = {},
      page: number = 1,
    ) => {
      loading.value = true;
      try {
        const res = await $apiClient.get(`/events/${eventId}/categories`, {
          params: { page, ...params },
        });

        const incoming =
          res?.data?.categories ?? res?.data?.data ?? res?.data ?? [];
        if (process.dev && !Array.isArray(incoming)) {
          console.warn(
            "[eventRegistration] registrationCategories not array",
            incoming,
          );
        }
        registrationCategories.value = Array.isArray(incoming)
          ? JSON.parse(JSON.stringify(incoming))
          : [];
        error.value = null;
        return registrations.value;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const fetchRegistration = async (eventId: any, regId: any, params = {}) => {
      loading.value = true;
      try {
        const res = await getRegistration(eventId, regId, params);
        registration.value = res.data.registration || res.data;
        error.value = null;
        return registration.value;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const getRegistration = async (eventId: any, regId: any, params = {}) => {
      return await $apiClient.get(`/events/${eventId}/registrations/${regId}`, {
        params,
      });
    };

    const createRegistration = async (eventId: any, regData: any) => {
      loading.value = true;
      try {
        const res = await $apiClient.post(
          `/events/${eventId}/registrations`,
          regData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );
        registrations.value.unshift(res.data);
        error.value = null;
        return res.data.registration;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    // ✅ Admin/Super Admin update (PUT /events/{event}/registrations/{registration})
    const updateRegistration = async (
      eventId: number,
      regId: number,
      regData: any,
    ) => {
      loading.value = true;
      try {
        const res = await $apiClient.post(
          `/events/${eventId}/registrations/${regId}`,
          { _method: "PUT", ...regData },
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );

        const updated = res.data?.registration ?? res.data;

        // Single view আপডেট
        if (registration.value?.id === regId) {
          registration.value = updated;
        }

        // List আপডেট
        const idx = registrations.value.findIndex((r: any) => r.id === regId);
        if (idx !== -1) registrations.value[idx] = updated;

        error.value = null;
        return updated;
      } catch (err: any) {
        error.value = err.response?.data?.message || err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const updateMyRegistration = async (regId: number, regData: any) => {
      loading.value = true;

      try {
        const res = await $apiClient.post(
          `/my-event-registrations/${regId}`,
          { _method: "PUT", ...regData },
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );

        // update single registration
        if (registration.value?.id === regId) {
          registration.value = res.data.registration;
        }

        // update list if already loaded
        const idx = registrations.value.findIndex((r: any) => r.id === regId);
        if (idx !== -1) {
          registrations.value[idx] = res.data.registration;
        }

        error.value = null;
        return res.data.registration;
      } catch (err: any) {
        error.value = err.response?.data?.message || err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const updatePayment = async (
      eventId: number,
      regId: number,
      regData: any,
    ) => {
      loading.value = true;

      const formData = new FormData();
      formData.append("_method", "PUT");
      // if (regData.attachment) {
      // }
      formData.append("payment_attachment", regData.payment_info.attachment);

      formData.append("payment_info[amount]", regData.payment_info.amount);
      formData.append(
        "payment_info[sender_info]",
        regData.payment_info.sender_info,
      );

      formData.append("payment_info[paid_at]", regData.payment_info.paid_at);
      formData.append("payment_info[method]", regData.payment_info.method);
      formData.append(
        "payment_info[reference]",
        regData.payment_info.reference,
      );

      try {
        const res = await $apiClient.post(
          `/events/${eventId}/registrations/${regId}/update-payment`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        );

        const idx = registrations.value.findIndex((r) => r.id === regId);

        if (idx !== -1) registrations.value[idx] = res.data.registration;
        if (registration.value?.id === regId) {
          registration.value = res.data.registration;
        }
        error.value = null;
        return res.data.registration;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const verifyPayment = async (eventId: number, regId: number) => {
      return await $apiClient.put(
        `/events/${eventId}/registrations/${regId}/verify-payment`,
      );
    };

    const initiateSslCommerzPayment = async (eventId: number, regId: number) => {
      try {
        loading.value = true;
        const response = await $apiClient.post('/payments/sslcommerz/init', {
          payable_type: 'event',
          payable_id: regId,
        });
        
        if (response.data?.gateway_url) {
          // Redirect to SSLCommerz gateway
          window.location.href = response.data.gateway_url;
        }
        return response.data;
      } catch (err: any) {
        error.value = err.response?.data?.message || err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const deleteRegistration = async (eventId: number, regId: number) => {
      loading.value = true;
      try {
        await $apiClient.delete(`/events/${eventId}/registrations/${regId}`);

        error.value = null;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const fetchMyRegistrations = async (page: number = 1) => {
      loading.value = true;

      try {
        const res = await $apiClient.get(`/my-event-registrations`, {
          params: { page },
        });

        // console.log({ res });

        const incoming =
          res?.data?.registrations ?? res?.data?.data ?? res?.data ?? [];
        if (process.dev && !Array.isArray(incoming)) {
          console.warn(
            "[eventRegistration] my registrations not array",
            incoming,
          );
        }
        registrations.value = Array.isArray(incoming)
          ? JSON.parse(JSON.stringify(incoming))
          : [];

        error.value = null;

        return registrations.value;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const fetchMyRegistration = async (
      regId: number,
      params: Record<string, string>,
    ) => {
      loading.value = true;

      try {
        const res = await $apiClient.get(`/my-event-registrations/${regId}`, {
          params,
        });

        registration.value = res.data?.registration || {};
        error.value = null;
        return registration.value;
      } catch (err: any) {
        error.value = err.message;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    return {
      registrations,
      registrationCategories,
      registration,
      loading,
      error,
      fetchMyRegistrations,
      fetchRegistrationCategories,
      fetchMyRegistration,
      fetchRegistration,
      fetchRegistrations,
      createRegistration,
      updateRegistration,
      updateMyRegistration,
      updatePayment,
      verifyPayment,
      initiateSslCommerzPayment,
      deleteRegistration,
      getRegistration,
    };
  },
);
