<script setup lang="ts">
// লজিক আগের event/duplicate.vue-র মতোই; শুধু ডিজাইন নতুন
import type { EventPropertyInput } from "~/libs/interfaces/event-property";

const props = defineProps({
  onSuccess: {
    type: Function,
    required: true,
  },
});

const route = useRoute();

const eventStore = useEventStore();

await useAsyncData("event", async () => await eventStore.fetchEvent(route.params.id as any));

const title = ref<string>(eventStore.event?.name || "");
const description = ref<string>(eventStore.event?.description || "");
const started_date = ref<string>(eventStore.event?.started_date || "");
const location = ref<string>(eventStore.event?.location || "");
const properties = ref<EventPropertyInput[]>(eventStore.event?.event_properties || []);

const registration_categories = ref<any[]>(eventStore.event?.registration_categories || []);
const duration = ref(eventStore.event?.duration || 0);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

const createEvent = async () => {
  errors.value = null;
  loading.value = true;

  try {
    await eventStore.createEvent({
      name: title.value,
      description: description.value,
      started_date: started_date.value,
      duration: duration.value,
      location: location.value,
      properties: properties.value,
      registration_categories: registration_categories.value,
    } as any);
    props.onSuccess();
  } catch (err: any) {
    errors.value = err.response.data.errors ?? "Failed to duplicate article.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <AdminEventFormNameInput v-model="title" :errors="errors?.name || []" />
    <AdminEventFormDescriptionInput v-model="description" :errors="errors?.description || []" />

    <div class="grid gap-4 md:grid-cols-2">
      <AdminEventFormStartDateInput v-model="started_date" :errors="errors?.started_date || []" />
      <AdminEventFormDurationInput v-model="duration" :errors="errors?.duration || []" />
    </div>

    <div>
      <label for="event-location" class="ui-label">Event Location</label>
      <input id="event-location" v-model="location" type="text" placeholder="Event Location" class="ui-input" />
    </div>

    <div class="border-t border-ink-100 pt-6">
      <h3 class="mb-4 text-lg font-extrabold text-ink-900">Registration Categories</h3>
      <AdminEventRegistrationCategoriesEditor v-model="registration_categories" :errors="errors" />
    </div>

    <div class="border-t border-ink-100 pt-6">
      <h3 class="mb-4 text-lg font-extrabold text-ink-900">Form Properties</h3>
      <AdminEventPropertiesEditor v-model="properties" :errors="errors" />
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" :disabled="loading" @click="createEvent">
        <span v-if="loading">Duplicating...</span>
        <span v-else>Duplicate Event</span>
      </button>
    </div>

    <p v-if="errors && typeof errors === 'string'" class="text-sm text-red-600">
      {{ errors }}
    </p>
  </div>
</template>
