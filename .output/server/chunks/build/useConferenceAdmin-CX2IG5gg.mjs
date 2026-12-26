import { u as useNuxtApp } from '../virtual/entry.mjs';

// app/composables/useConferenceAdmin.ts
var useConferenceAdmin = () => {
	const { $apiClient } = useNuxtApp();
	const api = $apiClient;
	const base = "/conference/admin";
	const imageUrl = (value) => {
		if (!value) return null;
		const apiBase = api.defaults.baseURL;
		if (!apiBase) return value;
		try {
			const apiUrl = new URL(apiBase);
			const image = new URL(value, apiUrl.origin);
			if (image.pathname.startsWith("/storage/conference/") && (value.startsWith("/") || [
				"localhost",
				"127.0.0.1",
				"[::1]"
			].includes(image.hostname))) return new URL(image.pathname + image.search, apiUrl.origin).href;
		} catch {
			return value;
		}
		return value;
	};
	const errorMessage = (error, fallback = "Something went wrong.") => {
		const data = error?.response?.data;
		if (data?.errors) return Object.values(data.errors).flat().join("\n");
		return data?.message || fallback;
	};
	const fieldErrors = (error) => error?.response?.data?.errors || {};
	const upload = async (file, folder) => {
		const body = new FormData();
		body.append("file", file);
		body.append("folder", folder);
		const { data } = await api.post(`${base}/uploads`, body, { headers: { "Content-Type": "multipart/form-data" } });
		return imageUrl(data.url);
	};
	const toInputDateTime = (value) => value ? value.replace(" ", "T").slice(0, 16) : "";
	const formatDateTime = (value) => {
		if (!value) return "—";
		return new Date(value.replace(" ", "T")).toLocaleString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			hour12: true
		});
	};
	const money = (amount, currency = "BDT") => {
		const value = Number(amount || 0).toLocaleString("en-IN");
		return currency === "USD" ? `US$${value}` : `৳${value}`;
	};
	return {
		api,
		base,
		imageUrl,
		errorMessage,
		fieldErrors,
		upload,
		toInputDateTime,
		formatDateTime,
		money
	};
};

export { useConferenceAdmin as u };
//# sourceMappingURL=useConferenceAdmin-CX2IG5gg.mjs.map
