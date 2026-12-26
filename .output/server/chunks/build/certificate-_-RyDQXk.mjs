import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/stores/certificate.ts
var useCertificateStore = defineStore("certificate", () => {
	const certificates = ref([]);
	const issueResult = ref(null);
	const loading = ref(false);
	const issuing = ref(false);
	const error = ref(null);
	const tpl = ref(null);
	const tplSigners = ref([]);
	const tplLoading = ref(false);
	const tplSaving = ref(false);
	const { $apiClient } = useNuxtApp();
	const toDownloadUrl = (code) => {
		return `${(($apiClient?.defaults)?.baseURL || "").replace(/\/+$/, "")}/certificates/${code}/download`;
	};
	/**
	* GET /my/certificates
	* Logged-in user's certificates
	*/
	const fetchMyCertificates = async () => {
		loading.value = true;
		error.value = null;
		try {
			const res = await $apiClient.get("/my/certificates");
			const rows = Array.isArray(res?.data) ? res.data : [];
			certificates.value = rows.map((r) => ({
				...r,
				download_url: r.download_url || toDownloadUrl(r.code)
			}));
			return certificates.value;
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Failed to load certificates.";
			certificates.value = [];
			return [];
		} finally {
			loading.value = false;
		}
	};
	/**
	* POST /events/{event}/certificates/issue
	* Bulk issue (optionally for a given list of registration IDs)
	*/
	const issueCertificates = async (eventId, payload = {}) => {
		issuing.value = true;
		error.value = null;
		try {
			const res = await $apiClient.post(`/events/${eventId}/certificates/issue`, payload);
			issueResult.value = res.data || null;
			return issueResult.value;
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Issuing failed.";
			issueResult.value = null;
			throw err;
		} finally {
			issuing.value = false;
		}
	};
	const fetchCertificate = async (code) => {
		loading.value = true;
		error.value = null;
		try {
			const meta = (await $apiClient.get(`/certificates/${code}`))?.data;
			if (!meta) return null;
			return {
				...meta,
				download_url: toDownloadUrl(meta.code)
			};
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Failed to load certificate.";
			return null;
		} finally {
			loading.value = false;
		}
	};
	/**
	* GET /events/{event}/certificate-template  — দেখা
	*/
	const fetchTemplate = async (eventId) => {
		tplLoading.value = true;
		error.value = null;
		try {
			const res = await $apiClient.get(`/events/${eventId}/certificate-template`);
			tpl.value = res.data?.template ?? null;
			tplSigners.value = res.data?.signers ?? [];
			return res.data;
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Failed to load template.";
			tpl.value = null;
			tplSigners.value = [];
			return {
				template: null,
				signers: []
			};
		} finally {
			tplLoading.value = false;
		}
	};
	/**
	* POST /events/{event}/certificate-template — তৈরি/আপডেট (upsert)
	* Accepts: backgroundFile + signers[]
	*/
	const upsertTemplate = async (eventId, input = {}) => {
		tplSaving.value = true;
		error.value = null;
		try {
			const fd = new FormData();
			if (input.backgroundFile) fd.append("background", input.backgroundFile);
			if (Array.isArray(input.signers)) input.signers.forEach((s, i) => {
				if (s.name) fd.append(`signers[${i}][name]`, s.name);
				if (s.designation) fd.append(`signers[${i}][designation]`, s.designation);
				fd.append(`signers[${i}][sort_order]`, String(s.sort_order ?? 0));
				if (s.signatureFile) fd.append(`signers[${i}][signature]`, s.signatureFile);
				else if (s.signature_image_path) fd.append(`signers[${i}][signature_image_path]`, s.signature_image_path);
			});
			if (typeof input.settings == "object" && input.settings !== null) Object.keys(input.settings).forEach((key) => {
				fd.append(`settings[${key}]`, encodeURIComponent(String(input.settings[key]) || ""));
			});
			const res = await $apiClient.post(`/events/${eventId}/certificate-template`, fd, { headers: { "Content-Type": "multipart/form-data" } });
			tpl.value = res.data?.template ?? null;
			tplSigners.value = res.data?.signers ?? [];
			return res.data;
		} catch (err) {
			error.value = err?.response?.data?.message || err?.message || "Failed to save template.";
			throw err;
		} finally {
			tplSaving.value = false;
		}
	};
	const resetIssueResult = () => {
		issueResult.value = null;
	};
	return {
		certificates,
		issueResult,
		loading,
		issuing,
		error,
		fetchMyCertificates,
		issueCertificates,
		fetchCertificate,
		tpl,
		tplSigners,
		tplLoading,
		tplSaving,
		fetchTemplate,
		upsertTemplate,
		resetIssueResult
	};
});

export { useCertificateStore as u };
//# sourceMappingURL=certificate-_-RyDQXk.mjs.map
