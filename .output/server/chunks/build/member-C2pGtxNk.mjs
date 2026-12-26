import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/member.ts
var useMemberStore = defineStore("member", () => {
	const members = ref([]);
	const lifeMembers = ref([]);
	const generalMembers = ref([]);
	const member = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchMembers = async (params = {}) => {
		loading.value = true;
		try {
			const response = await $apiClient.get("/members", { params });
			const incoming = response?.data?.data ?? response?.data?.members ?? response?.data ?? [];
			members.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			error.value = null;
			return members.value;
		} catch (err) {
			error.value = err.message;
		} finally {
			loading.value = false;
		}
	};
	const fetchMemberList = async () => {
		loading.value = true;
		try {
			const response = await $apiClient.get("/member-list");
			const incoming = response?.data?.data ?? response?.data?.members ?? response?.data ?? [];
			members.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			error.value = null;
			return members.value;
		} catch (err) {
			error.value = err.message;
		} finally {
			loading.value = false;
		}
	};
	const fetchLifeMembers = async (params = {}) => {
		loading.value = true;
		try {
			const response = await $apiClientPub.get("/life-members", { params });
			const incoming = response?.data?.data ?? response?.data?.lifeMembers ?? response?.data ?? [];
			lifeMembers.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			error.value = null;
			return lifeMembers.value;
		} catch (err) {
			error.value = err.message;
		} finally {
			loading.value = false;
		}
	};
	const fetchGeneralMembers = async (params = {}) => {
		loading.value = true;
		try {
			const response = await $apiClientPub.get("/general-members", { params });
			const incoming = response?.data?.data ?? response?.data?.generalMembers ?? response?.data ?? [];
			generalMembers.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			error.value = null;
			return generalMembers.value;
		} catch (err) {
			error.value = err.message;
		} finally {
			loading.value = false;
		}
	};
	const fetchMember = async (id) => {
		try {
			const response = await $apiClient.get(`/members/${id}`);
			member.value = response.data;
			return member.value;
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const fetchMyMembership = async () => {
		loading.value = true;
		try {
			const response = await $apiClient.get("/my-membership");
			member.value = response.data;
			error.value = null;
			return member.value;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			member.value = null;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const createMember = async (memberData) => {
		try {
			return (await $apiClient.post("/members", memberData)).data.member;
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const submitPaymentInfo = async (memberId, formData) => {
		try {
			loading.value = true;
			const response = await $apiClient.post(`/members/${memberId}/make-payment`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchMember(memberId);
			return response.data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const initiateSslCommerzPayment = async (memberId) => {
		try {
			loading.value = true;
			const response = await $apiClient.post("/payments/sslcommerz/init", {
				payable_type: "membership",
				payable_id: memberId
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
	const updateMember = async (id, memberData) => {
		try {
			await $apiClient.put(`/members/${id}`, memberData);
			await fetchMembers();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const updateMyMembership = async (memberData) => {
		loading.value = true;
		try {
			const response = await $apiClient.put("/my-membership", memberData);
			member.value = response.data.member;
			error.value = null;
			return member.value;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateMemberStatus = async (id, status, activateAt = null) => {
		try {
			await $apiClient.patch(`/members/${id}/status`, {
				status,
				activateAt
			});
			await fetchMembers();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const updateMemberLmNo = async (id, lm_no, params) => {
		try {
			await $apiClient.patch(`/members/${id}/lm-no`, { lm_no });
			await fetchMembers(params);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const submitAttachments = async (memberId, formData) => {
		try {
			loading.value = true;
			const response = await $apiClient.post(`/members/${memberId}/attachments`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchMember(memberId);
			return response.data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const submitAttachmentsForLifeMember = async (memberId, formData) => {
		try {
			loading.value = true;
			const response = await $apiClient.post(`/members/${memberId}/attachments-for-life-member`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchMember(memberId);
			return response.data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const sendSmsToMember = async (memberId, params = {}) => {
		try {
			loading.value = true;
			const response = await $apiClient.post(`/members/${memberId}/send-sms`, params, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchMember(memberId);
			return response.data;
		} catch (err) {
			error.value = err.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteMember = async (id) => {
		try {
			await $apiClient.delete(`/members/${id}`);
			await fetchMembers();
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const createChamber = async (chamberData) => {
		try {
			await $apiClient.post("/chambers", chamberData);
			if (member.value?.id) await fetchMember(member.value.id);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const updateChamber = async (id, chamberData) => {
		try {
			await $apiClient.put(`/chambers/${id}`, chamberData);
			if (member.value?.id) await fetchMember(member.value.id);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const deleteChamber = async (id) => {
		try {
			await $apiClient.delete(`/chambers/${id}`);
			if (member.value?.id) await fetchMember(member.value.id);
		} catch (err) {
			error.value = err.message;
			throw err;
		}
	};
	const exportMembersExcel = async (params = {}) => {
		loading.value = true;
		try {
			const response = await $apiClient.get("/members-export", {
				params,
				responseType: "blob",
				headers: { Accept: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }
			});
			const filename = (response.headers?.["content-disposition"] || "").match(/filename="?([^"]+)"?/i)?.[1] || "members.xlsx";
			const blob = new Blob([response.data], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
			const url = (void 0).URL.createObjectURL(blob);
			const a = (void 0).createElement("a");
			a.href = url;
			a.download = filename;
			(void 0).body.appendChild(a);
			a.click();
			a.remove();
			(void 0).URL.revokeObjectURL(url);
			error.value = null;
			return true;
		} catch (err) {
			const e = err;
			error.value = e?.response?.data?.message || e?.message || "Export failed";
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		members,
		lifeMembers,
		generalMembers,
		member,
		loading,
		error,
		fetchMembers,
		fetchMemberList,
		fetchLifeMembers,
		fetchGeneralMembers,
		fetchMember,
		fetchMyMembership,
		createMember,
		updateMember,
		updateMyMembership,
		updateMemberStatus,
		updateMemberLmNo,
		deleteMember,
		createChamber,
		updateChamber,
		deleteChamber,
		submitPaymentInfo,
		initiateSslCommerzPayment,
		submitAttachments,
		submitAttachmentsForLifeMember,
		sendSmsToMember,
		exportMembersExcel
	};
});

export { useMemberStore as u };
//# sourceMappingURL=member-C2pGtxNk.mjs.map
