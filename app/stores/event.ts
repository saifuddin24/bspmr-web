import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";
import { appendFormData } from "~/libs/form-data";

export const useEventStore = defineStore("event", () => {
  const events = ref<any[]>([]);
  const event = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllEvents = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/events");
      const incoming =
        response?.data?.events ?? response?.data?.data ?? response?.data ?? [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[event] events payload not array", incoming);
      }
      events.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      return events.value;
    } catch (err: any) {
      error.value = err.message;
      events.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchPublishedEvents = async (limit: number | null = null) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/published-events", {
        params: { limit },
      });
      const incoming =
        response?.data?.events ?? response?.data?.data ?? response?.data ?? [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[event] published payload not array", incoming);
      }
      events.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      return events.value;
    } catch (err: any) {
      error.value = err.message;
      events.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchFilteredPublishedEvents = async (limit: number | null = null) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/filtered-published-events", {
        params: { limit },
      });
      const incoming =
        response?.data?.events ?? response?.data?.data ?? response?.data ?? [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[event] filtered published payload not array", incoming);
      }
      events.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      return events.value;
    } catch (err: any) {
      error.value = err.message;
      events.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchEvent = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get(`/events/${id}`);
      event.value = response.data?.event || null;
      return event.value;
    } catch (err: any) {
      error.value = err.message;
      event.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createEvent = async (eventData: any) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.post("/events", eventData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      await fetchAllEvents();
      return response.data?.event || null;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // const updateEvent = async (id: number, eventData: any) => {
  //   loading.value = true;
  //   error.value = null;
  //   try {
  //     await $apiClient.put(`/events/${id}`, eventData, {
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //     });
  //     await fetchEvent(id); // Refresh the event after update
  //   } catch (err: any) {
  //     error.value = err.message;
  //     throw err;
  //   } finally {
  //     loading.value = false;
  //   }
  // };

  // stores/event.ts (or where updateEvent lives)
  const updateEvent = async (id: number, eventData: any) => {
    loading.value = true;
    error.value = null;

    try {
      // safety: remove stray non-file 'signature' keys if present on eventData itself
      if (Array.isArray(eventData.signers)) {
        eventData.signers = eventData.signers.map((s: any) => {
          // শুধুই signers formatting; অন্য কিছু ছুঁই না
          if ("signature" in s && !(s.signature instanceof File)) {
            // নন-ফাইল হলে পাঠাবোই না
            const { signature, ...rest } = s;
            return rest;
          }
          return s;
        });
      }

      const fd = new FormData();
      fd.append("_method", "PUT");

      // === বাকিগুলো যেভাবে পাঠাচ্ছেন সেভাবেই রাখি ===
      if (eventData.name !== undefined) fd.append("name", eventData.name ?? "");
      if (eventData.description !== undefined)
        fd.append("description", eventData.description ?? "");
      if (eventData.started_date !== undefined)
        fd.append("started_date", eventData.started_date ?? "");
      if (eventData.start_time !== undefined)
        fd.append("start_time", eventData.start_time ?? "");
      if (eventData.location !== undefined)
        fd.append("location", eventData.location ?? "");
      if (eventData.google_map_link !== undefined)
        fd.append("google_map_link", eventData.google_map_link ?? "");
      if (eventData.duration !== undefined)
        fd.append("duration", String(eventData.duration ?? 0));
      if (eventData.capacity !== undefined && eventData.capacity !== null) {
        fd.append("capacity", String(eventData.capacity));
      }
      if (eventData.has_abstract_submission !== undefined) {
        fd.append(
          "has_abstract_submission",
          eventData.has_abstract_submission ? "1" : "0",
        );
      }
      if (eventData.abstract_submission_instruction !== undefined) {
        fd.append(
          "abstract_submission_instruction",
          eventData.abstract_submission_instruction ?? "",
        );
      }

      // নোট: আপনি যেভাবে দিচ্ছেন ঠিক সেভাবে রাখতে চেয়েছেন,
      // তবে array/object দিলে FormData-তে JSON string করাই safer
      if (eventData.properties !== undefined) {
        appendFormData(fd, eventData.properties ?? [], "properties");

        // fd.append("properties", JSON.stringify(eventData.properties ?? []));
      }
      if (eventData.registration_categories !== undefined) {
        appendFormData(
          fd,
          eventData.registration_categories ?? [],
          "registration_categories",
        );

        // fd.append(
        //   "registration_categories",
        //   JSON.stringify(eventData.registration_categories ?? [])
        // );
      }

      // === ONLY signers formatted (nested + file) ===
      const signers = eventData.signers ?? [];
      signers.forEach((s: any, i: number) => {
        fd.append(`signers[${i}][name]`, s.name ?? "");
        if (s.designation !== undefined && s.designation !== null) {
          fd.append(`signers[${i}][designation]`, s.designation);
        }
        fd.append(`signers[${i}][sort_order]`, String(s.sort_order ?? 0));

        // নতুন ফাইল থাকলে তবেই signature পাঠান
        if (s.signatureFile instanceof File) {
          fd.append(`signers[${i}][signature]`, s.signatureFile);
        } else if (s.signature_image_path) {
          // পুরনো path রাখুন
          fd.append(
            `signers[${i}][signature_image_path]`,
            s.signature_image_path,
          );
        }
        // signature_image_url কখনও পাঠাবেন না
      });

      // ⬇️ এই কলের জন্য JSON হেডার override করুন
      await $apiClient.post(`/events/${id}`, fd, {
        headers: {
          // ডিফল্ট application/json থাকলে এটা ওভাররাইড হবে
          "Content-Type": "multipart/form-data",
        },
        // Axios যেন FormData-টা টাচ না করে
        transformRequest: (d) => d,
      });

      await fetchEvent(id);
    } catch (err: any) {
      error.value = err?.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateEventProperties = async (id: number, eventData: any) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.post(`/events/${id}/update-properties`, eventData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      await fetchEvent(id); // Refresh the event after update
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const publishEvent = async (id: number, date?: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.patch(
        `/events/${id}/publish${date ? `/${date}` : ""}`,
      );

      // Update the specific event in the events array
      const eventIndex = events.value.findIndex((a) => a.id === id);
      if (eventIndex !== -1) {
        events.value[eventIndex] = {
          ...events.value[eventIndex],
          published_at: response.data.published_at,
        };
      }

      // Also update the current event if it's the one being published
      if (event.value && event.value.id === id) {
        event.value = {
          ...event.value,
          published_at: response.data.published_at,
        };
      }

      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const unPublishEvent = async (id: number, date?: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.patch(
        `/events/${id}/unpublish${date ? `/${date}` : ""}`,
      );

      // Update the specific event in the events array
      const eventIndex = events.value.findIndex((a) => a.id === id);
      if (eventIndex !== -1) {
        events.value[eventIndex] = {
          ...events.value[eventIndex],
          published_at: response.data.published_at,
        };
      }

      // Also update the current event if it's the one being published
      if (event.value && event.value.id === id) {
        event.value = {
          ...event.value,
          published_at: response.data.published_at,
        };
      }

      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const uploadCoverPhoto = async (eventId: number, coverPhoto: FormData) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.post(
        `/events/${eventId}/upload-cover-photo`,
        coverPhoto,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      await fetchEvent(eventId); // Refresh the event after uploading the photo
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteEvent = async (eventId: number, name: string) => {
    loading.value = true;
    try {
      const response = await $apiClient.delete(`/events/${eventId}`, {
        params: { name },
      });
      await fetchAllEvents();

      return response;
    } catch (err: any) {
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
    deleteEvent,
  };
});
