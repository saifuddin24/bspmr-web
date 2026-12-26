import { defineStore } from 'pinia';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { D as ref } from '../_/vue.mjs';

// app/stores/payment.ts
var usePaymentStore = defineStore("payment", () => {
	const payments = ref([]);
	const myPayments = ref([]);
	const currentPayment = ref(null);
	const currentInvoice = ref(null);
	const loading = ref(false);
	const loadingMy = ref(false);
	const loadingInvoice = ref(false);
	const error = ref(null);
	const errorMy = ref(null);
	const errorInvoice = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchPayments = async (params = {}) => {
		loading.value = true;
		error.value = null;
		try {
			const res = await $apiClient.get("/payments", { params });
			payments.value = Array.isArray(res.data) ? res.data : [];
			return payments.value;
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Failed to load payments";
			payments.value = [];
			return [];
		} finally {
			loading.value = false;
		}
	};
	const fetchMyPayments = async (params = {}) => {
		loadingMy.value = true;
		errorMy.value = null;
		try {
			const res = await $apiClient.get("/payments/my", { params });
			myPayments.value = Array.isArray(res.data) ? res.data : [];
			return myPayments.value;
		} catch (err) {
			errorMy.value = err?.response?.data?.message || err?.message || "Failed to load my payments";
			myPayments.value = [];
			return [];
		} finally {
			loadingMy.value = false;
		}
	};
	const fetchInvoice = async (paymentId) => {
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
		} catch (err) {
			errorInvoice.value = err?.response?.data?.message || err?.message || "Failed to load invoice";
			currentInvoice.value = null;
			return null;
		} finally {
			loadingInvoice.value = false;
		}
	};
	const resetInvoice = () => {
		currentInvoice.value = null;
		errorInvoice.value = null;
	};
	const exportPaymentsExcel = async (params = {}) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/payments-export", {
				params,
				responseType: "blob",
				headers: { Accept: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }
			});
			const filename = (response.headers?.["content-disposition"] || "").match(/filename="?([^"]+)"?/i)?.[1] || "payments.xlsx";
			const blob = new Blob([response.data], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
			const url = (void 0).URL.createObjectURL(blob);
			const a = (void 0).createElement("a");
			a.href = url;
			a.download = filename;
			(void 0).body.appendChild(a);
			a.click();
			a.remove();
			(void 0).URL.revokeObjectURL(url);
			return true;
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Export failed";
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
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
		fetchPayments,
		fetchMyPayments,
		fetchInvoice,
		resetInvoice,
		exportPaymentsExcel
	};
});

export { usePaymentStore as u };
//# sourceMappingURL=payment-D0nj7Nd-.mjs.map
