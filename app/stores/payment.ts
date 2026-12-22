import { defineStore } from "pinia";
import { ref } from "vue";
import type { AxiosInstance } from "axios";
import { useNuxtApp } from "#app";

export const usePaymentStore = defineStore("payment", () => {
  // ---- state ----
  const payments = ref<any[]>([]); // all payments (admin/report list)
  const myPayments = ref<any[]>([]); // logged-in user's payments
  const currentPayment = ref<any>(null); // (keep as-is, if you used it elsewhere)
  const currentInvoice = ref<any>(null); // detailed invoice payload

  const loading = ref<boolean>(false); // for fetchPayments
  const loadingMy = ref<boolean>(false); // for fetchMyPayments
  const loadingInvoice = ref<boolean>(false); // for fetchInvoice

  const error = ref<string | null>(null);
  const errorMy = ref<string | null>(null);
  const errorInvoice = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  // ---- actions ----
  // GET /payments  (already existed)
  const fetchPayments = async (params: Record<string, any> = {}) => {
    loading.value = true;
    error.value = null;
    try {
      const res = await $apiClient.get("/payments", { params });
      payments.value = Array.isArray(res.data) ? res.data : [];
      return payments.value;
    } catch (err: any) {
      error.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load payments";
      payments.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  // NEW: GET /payments/my  → logged-in user's own payments
  const fetchMyPayments = async (params: Record<string, any> = {}) => {
    loadingMy.value = true;
    errorMy.value = null;
    try {
      const res = await $apiClient.get("/payments/my", { params });
      myPayments.value = Array.isArray(res.data) ? res.data : [];
      return myPayments.value;
    } catch (err: any) {
      errorMy.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load my payments";
      myPayments.value = [];
      return [];
    } finally {
      loadingMy.value = false;
    }
  };

  // NEW: GET /payments/{payment}/invoice  → single invoice (admin: any, user: own only)
  const fetchInvoice = async (paymentId: number | string) => {
    if (!paymentId && paymentId !== 0) {
      errorInvoice.value = "Payment id is required";
      return null;
    }
    loadingInvoice.value = true;
    errorInvoice.value = null;
    try {
      const res = await $apiClient.get(`/payments/${paymentId}/invoice`);
      currentInvoice.value = res.data || null;
      return currentInvoice.value;
    } catch (err: any) {
      errorInvoice.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load invoice";
      currentInvoice.value = null;
      return null;
    } finally {
      loadingInvoice.value = false;
    }
  };

  // (optional) small helpers
  const resetInvoice = () => {
    currentInvoice.value = null;
    errorInvoice.value = null;
  };

  // NEW: GET /payments-export -> excel download
  const exportPaymentsExcel = async (params: Record<string, any> = {}) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/payments-export", {
        params,
        responseType: "blob",
        headers: {
          Accept:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });

      const cd = response.headers?.["content-disposition"] || "";
      const match = cd.match(/filename="?([^"]+)"?/i);
      const filename = match?.[1] || "payments.xlsx";

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      return true;
    } catch (err: any) {
      error.value =
        err?.response?.data?.message || err?.message || "Export failed";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    // state
    payments,
    myPayments,
    currentPayment,
    currentInvoice,
    loading,
    loadingMy,
    loadingInvoice,
    error,
    errorMy,
    errorInvoice,
    // actions
    fetchPayments,
    fetchMyPayments,
    fetchInvoice,
    resetInvoice,
    exportPaymentsExcel,
  };
});
