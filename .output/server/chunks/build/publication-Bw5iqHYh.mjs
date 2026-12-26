import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/publication.ts
var usePublicationStore = defineStore("publication", () => {
	const publicationList = ref([]);
	const publication = ref(null);
	const orders = ref([]);
	const order = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const payments = ref([]);
	const payment = ref(null);
	const currentPayment = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllPublications = async () => {
		try {
			loading.value = true;
			const { data } = await $apiClient.get("/publications");
			publicationList.value = data || [];
		} catch (err) {
			error.value = err.message;
			publicationList.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchActivePublications = async () => {
		try {
			loading.value = true;
			const { data } = await $apiClientPub.get("/active-publications");
			publicationList.value = data || [];
		} catch (err) {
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
		} catch (err) {
			console.error(err);
			error.value = err.message ?? "Failed to fetch publications.";
		} finally {
			loading.value = false;
		}
	};
	const updatePayment = async (publicationId, paymentData) => {
		loading.value = true;
		const formData = new FormData();
		formData.append("_method", "PUT");
		if (paymentData.attachment instanceof File) formData.append("payment_info[attachment]", paymentData.attachment);
		formData.append("payment_info[amount]", paymentData.amount);
		formData.append("payment_info[sender_info]", paymentData.sender_info);
		formData.append("payment_info[paid_at]", paymentData.paid_at);
		formData.append("payment_info[method]", paymentData.method);
		formData.append("payment_info[reference]", paymentData.reference);
		try {
			const updated = (await $apiClient.post(`/publications/${publicationId}/update-payment`, formData, { headers: { "Content-Type": "multipart/form-data" } })).data.payment;
			if (publication.value?.id === publicationId) publication.value.payment_info = updated.payment_info;
			error.value = null;
			return updated;
		} catch (err) {
			error.value = err.message ?? "Failed to update payment";
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const fetchPublication = async (id) => {
		try {
			loading.value = true;
			const { data } = await $apiClientPub.get(`/publications/${id}`);
			publication.value = data || null;
		} catch (err) {
			error.value = err.message;
			publication.value = null;
		} finally {
			loading.value = false;
		}
	};
	const fetchActivePublication = async (id) => {
		try {
			loading.value = true;
			const { data } = await $apiClientPub.get(`/active-publication-show/${id}`);
			publication.value = data || null;
		} catch (err) {
			error.value = err.message;
			publication.value = null;
		} finally {
			loading.value = false;
		}
	};
	const fetchOrders = async (publicationId) => {
		try {
			loading.value = true;
			const { data } = await $apiClient.get(`/publications/${publicationId}/orders`);
			publication.value = data.publication;
			orders.value = data.orders;
		} catch (err) {
			console.error(err);
			error.value = err.message ?? "Failed to fetch orders.";
		} finally {
			loading.value = false;
		}
	};
	const getOrder = async (publicationId, orderId) => {
		try {
			const { data } = await $apiClient.get(`/publications/${publicationId}/orders/${orderId}`);
			order.value = data?.order || null;
			return data;
		} catch (err) {
			console.error("Failed to fetch order", err);
			throw err;
		}
	};
	const checkMyOrder = async (publicationId) => {
		try {
			const { data } = await $apiClient.get(`/publications/${publicationId}/my-order`);
			return data;
		} catch (error) {
			console.error("Failed to fetch order:", error);
			return null;
		}
	};
	const verifyPublicationPayment = async (publicationId, orderId) => {
		try {
			loading.value = true;
			const { data } = await $apiClient.post(`/publications/${publicationId}/orders/${orderId}/verify-payment`);
			const idx = orders.value.findIndex((o) => o.id === orderId);
			if (idx !== -1) orders.value[idx] = data.order;
			return data.order;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const initiateSslCommerzPayment = async (orderId) => {
		try {
			loading.value = true;
			const response = await $apiClient.post("/payments/sslcommerz/init", {
				payable_type: "publication",
				payable_id: orderId
			});
			if (response.data?.gateway_url) (void 0).location.href = response.data.gateway_url;
			return response.data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const fetchMyPublicationPayment = async (id) => {
		try {
			loading.value = true;
			const { data } = await $apiClient.get(`/my-publication-payment/${id}`);
			payment.value = data || null;
		} catch (err) {
			error.value = err.message;
			payment.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createPublication = async (formData) => {
		try {
			loading.value = true;
			await $apiClient.post("/publications", formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchAllPublications();
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updatePublication = async (id, formData) => {
		try {
			loading.value = true;
			await $apiClient.post(`/publications/${id}?_method=PUT`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchPublication(id);
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deletePublication = async (id) => {
		try {
			loading.value = true;
			await $apiClient.delete(`/publications/${id}`);
			await fetchAllPublications();
		} catch (err) {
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
		updatePayment
	};
});

export { usePublicationStore as u };
//# sourceMappingURL=publication-Bw5iqHYh.mjs.map
