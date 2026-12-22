import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const usePublicationStore = defineStore("publication", () => {
  const publicationList = ref<any[]>([]);
  const publication = ref<any>(null);
  const orders = ref<any[]>([]);
  const order = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const payments = ref<any[]>([]);
  const payment = ref<any>(null);
  const currentPayment = ref<any | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: {
    $apiClient: AxiosInstance;
    $apiClientPub: AxiosInstance;
  } = useNuxtApp();

  // 🔹 Get all publications (public API)
  const fetchAllPublications = async () => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get("/publications");
      publicationList.value = data || [];
    } catch (err: any) {
      error.value = err.message;
      publicationList.value = [];
    } finally {
      loading.value = false;
    }
  };

  // 🔹 Get all publications (public API)
  const fetchActivePublications = async () => {
    try {
      loading.value = true;
      const { data } = await $apiClientPub.get("/active-publications");
      publicationList.value = data || [];
    } catch (err: any) {
      error.value = err.message;
      publicationList.value = [];
    } finally {
      loading.value = false;
    }
    return publication;
  };

  const fetchMyPublications = async () => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get("/my-publications");
      publicationList.value = data ?? [];
    } catch (err: any) {
      console.error(err);
      error.value = err.message ?? "Failed to fetch publications.";
    } finally {
      loading.value = false;
    }
  };

  const updatePayment = async (publicationId: number, paymentData: any) => {
    loading.value = true;

    const formData = new FormData();
    formData.append("_method", "PUT");

    if (paymentData.attachment instanceof File) {
      formData.append("payment_info[attachment]", paymentData.attachment);
    }

    formData.append("payment_info[amount]", paymentData.amount);
    formData.append("payment_info[sender_info]", paymentData.sender_info);
    formData.append("payment_info[paid_at]", paymentData.paid_at);
    formData.append("payment_info[method]", paymentData.method);
    formData.append("payment_info[reference]", paymentData.reference);

    try {
      const res = await $apiClient.post(
        `/publications/${publicationId}/update-payment`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      // 🔹 backend থেকে আসা order
      const updated = res.data.payment;

      // publication এ বসিয়ে দাও
      if (publication.value?.id === publicationId) {
        publication.value.payment_info = updated.payment_info;
      }

      error.value = null;
      return updated;
    } catch (err: any) {
      error.value = err.message ?? "Failed to update payment";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // 🔹 Get single publication (public API)
  const fetchPublication = async (id: number) => {
    try {
      loading.value = true;
      const { data } = await $apiClientPub.get(`/publications/${id}`);
      publication.value = data || null;
    } catch (err: any) {
      error.value = err.message;
      publication.value = null;
    } finally {
      loading.value = false;
    }
  };

  // 🔹 Get single publication (public API)
  const fetchActivePublication = async (id: number) => {
    try {
      loading.value = true;
      const { data } = await $apiClientPub.get(
        `/active-publication-show/${id}`
      );
      publication.value = data || null;
    } catch (err: any) {
      error.value = err.message;
      publication.value = null;
    } finally {
      loading.value = false;
    }
  };

  const fetchOrders = async (publicationId: number) => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get(
        `/publications/${publicationId}/orders`
      );
      publication.value = data.publication;
      orders.value = data.orders;
    } catch (err: any) {
      console.error(err);
      error.value = err.message ?? "Failed to fetch orders.";
    } finally {
      loading.value = false;
    }
  };

  const getOrder = async (publicationId: number, orderId: number) => {
    try {
      const { data } = await $apiClient.get(
        `/publications/${publicationId}/orders/${orderId}`
      );
      order.value = data?.order || null;
      return data;
    } catch (err) {
      console.error("Failed to fetch order", err);
      throw err;
    }
  };
  const checkMyOrder = async (publicationId: number) => {
    try {
      const { data } = await $apiClient.get(
        `/publications/${publicationId}/my-order`
      );
      return data;
    } catch (error: any) {
      console.error("Failed to fetch order:", error);
      return null;
    }
  };

  const verifyPublicationPayment = async (
    publicationId: number,
    orderId: number
  ) => {
    try {
      loading.value = true;
      const { data } = await $apiClient.post(
        `/publications/${publicationId}/orders/${orderId}/verify-payment`
      );

      // Update local state
      const idx = orders.value.findIndex((o) => o.id === orderId);
      if (idx !== -1) orders.value[idx] = data.order;

      return data.order;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const initiateSslCommerzPayment = async (orderId: number) => {
    try {
      loading.value = true;
      const response = await $apiClient.post('/payments/sslcommerz/init', {
        payable_type: 'publication',
        payable_id: orderId,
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

  // 🔹 Get single publication (public API)
  const fetchMyPublicationPayment = async (id: number) => {
    try {
      loading.value = true;
      const { data } = await $apiClient.get(`/my-publication-payment/${id}`);
      payment.value = data || null;
    } catch (err: any) {
      error.value = err.message;
      payment.value = null;
    } finally {
      loading.value = false;
    }
  };

  // 🔹 Create publication (auth required)
  const createPublication = async (formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post("/publications", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchAllPublications();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // 🔹 Update publication
  const updatePublication = async (id: number, formData: FormData) => {
    try {
      loading.value = true;
      await $apiClient.post(`/publications/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchPublication(id);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // 🔹 Delete publication
  const deletePublication = async (id: number) => {
    try {
      loading.value = true;
      await $apiClient.delete(`/publications/${id}`);
      await fetchAllPublications();
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    publicationList,
    publication,
    payments,
    payment,
    currentPayment,
    orders,
    order,
    loading,
    error,
    fetchAllPublications,
    fetchActivePublications,
    fetchActivePublication,
    fetchMyPublications,
    fetchMyPublicationPayment,
    fetchPublication,
    fetchOrders,
    getOrder,
    verifyPublicationPayment,
    initiateSslCommerzPayment,
    checkMyOrder,
    createPublication,
    updatePublication,
    deletePublication,
    updatePayment,
  };
});
