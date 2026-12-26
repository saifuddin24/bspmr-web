import { u as useNuxtApp } from '../virtual/entry.mjs';
import { defineStore } from 'pinia';
import { D as ref } from '../_/vue.mjs';

// app/libs/form-data.ts
function appendFormData(formData, data, parentKey = "") {
	if (data && typeof data === "object" && !(data instanceof File)) Object.keys(data).forEach((key) => {
		appendFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
	});
	else {
		const value = String(data).toLowerCase() == "true" ? 1 : String(data).toLowerCase() == "false" ? 0 : data;
		formData.append(parentKey, value ?? "");
	}
	return formData;
}
// app/stores/event.ts
var useEventStore = defineStore("event", () => {
	const events = ref([]);
	const event = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllEvents = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/events");
			const incoming = response?.data?.events ?? response?.data?.data ?? response?.data ?? [];
			events.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			return events.value;
		} catch (err) {
			error.value = err.message;
			events.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchPublishedEvents = async (limit = null) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/published-events", { params: { limit } });
			const incoming = response?.data?.events ?? response?.data?.data ?? response?.data ?? [];
			events.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			return events.value;
		} catch (err) {
			error.value = err.message;
			events.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchFilteredPublishedEvents = async (limit = null) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/filtered-published-events", { params: { limit } });
			const incoming = response?.data?.events ?? response?.data?.data ?? response?.data ?? [];
			events.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			return events.value;
		} catch (err) {
			error.value = err.message;
			events.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchEvent = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get(`/events/${id}`);
			event.value = response.data?.event || null;
			return event.value;
		} catch (err) {
			error.value = err.message;
			event.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createEvent = async (eventData) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.post("/events", eventData, { headers: { "Content-Type": "application/json" } });
			await fetchAllEvents();
			return response.data?.event || null;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateEvent = async (id, eventData) => {
		loading.value = true;
		error.value = null;
		try {
			if (Array.isArray(eventData.signers)) eventData.signers = eventData.signers.map((s) => {
				if ("signature" in s && !(s.signature instanceof File)) {
					const { signature, ...rest } = s;
					return rest;
				}
				return s;
			});
			const fd = new FormData();
			fd.append("_method", "PUT");
			if (eventData.name !== void 0) fd.append("name", eventData.name ?? "");
			if (eventData.description !== void 0) fd.append("description", eventData.description ?? "");
			if (eventData.started_date !== void 0) fd.append("started_date", eventData.started_date ?? "");
			if (eventData.start_time !== void 0) fd.append("start_time", eventData.start_time ?? "");
			if (eventData.location !== void 0) fd.append("location", eventData.location ?? "");
			if (eventData.google_map_link !== void 0) fd.append("google_map_link", eventData.google_map_link ?? "");
			if (eventData.duration !== void 0) fd.append("duration", String(eventData.duration ?? 0));
			if (eventData.capacity !== void 0 && eventData.capacity !== null) fd.append("capacity", String(eventData.capacity));
			if (eventData.has_abstract_submission !== void 0) fd.append("has_abstract_submission", eventData.has_abstract_submission ? "1" : "0");
			if (eventData.abstract_submission_instruction !== void 0) fd.append("abstract_submission_instruction", eventData.abstract_submission_instruction ?? "");
			if (eventData.properties !== void 0) appendFormData(fd, eventData.properties ?? [], "properties");
			if (eventData.registration_categories !== void 0) appendFormData(fd, eventData.registration_categories ?? [], "registration_categories");
			(eventData.signers ?? []).forEach((s, i) => {
				fd.append(`signers[${i}][name]`, s.name ?? "");
				if (s.designation !== void 0 && s.designation !== null) fd.append(`signers[${i}][designation]`, s.designation);
				fd.append(`signers[${i}][sort_order]`, String(s.sort_order ?? 0));
				if (s.signatureFile instanceof File) fd.append(`signers[${i}][signature]`, s.signatureFile);
				else if (s.signature_image_path) fd.append(`signers[${i}][signature_image_path]`, s.signature_image_path);
			});
			await $apiClient.post(`/events/${id}`, fd, {
				headers: { "Content-Type": "multipart/form-data" },
				transformRequest: (d) => d
			});
			await fetchEvent(id);
		} catch (err) {
			error.value = err?.response?.data?.message || err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateEventProperties = async (id, eventData) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.post(`/events/${id}/update-properties`, eventData, { headers: { "Content-Type": "application/json" } });
			await fetchEvent(id);
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const publishEvent = async (id, date) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.patch(`/events/${id}/publish${date ? `/${date}` : ""}`);
			const eventIndex = events.value.findIndex((a) => a.id === id);
			if (eventIndex !== -1) events.value[eventIndex] = {
				...events.value[eventIndex],
				published_at: response.data.published_at
			};
			if (event.value && event.value.id === id) event.value = {
				...event.value,
				published_at: response.data.published_at
			};
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const unPublishEvent = async (id, date) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.patch(`/events/${id}/unpublish${date ? `/${date}` : ""}`);
			const eventIndex = events.value.findIndex((a) => a.id === id);
			if (eventIndex !== -1) events.value[eventIndex] = {
				...events.value[eventIndex],
				published_at: response.data.published_at
			};
			if (event.value && event.value.id === id) event.value = {
				...event.value,
				published_at: response.data.published_at
			};
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const uploadCoverPhoto = async (eventId, coverPhoto) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.post(`/events/${eventId}/upload-cover-photo`, coverPhoto, { headers: { "Content-Type": "multipart/form-data" } });
			await fetchEvent(eventId);
			return response.data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteEvent = async (eventId, name) => {
		loading.value = true;
		try {
			const response = await $apiClient.delete(`/events/${eventId}`, { params: { name } });
			await fetchAllEvents();
			return response;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	return {
		events,
		event,
		loading,
		error,
		fetchAllEvents,
		fetchPublishedEvents,
		fetchFilteredPublishedEvents,
		fetchEvent,
		createEvent,
		updateEvent,
		updateEventProperties,
		publishEvent,
		unPublishEvent,
		uploadCoverPhoto,
		deleteEvent
	};
});

export { useEventStore as u };
//# sourceMappingURL=event-BZ3ugBk3.mjs.map
