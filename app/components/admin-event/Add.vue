<script setup lang="ts">
// লজিক আগের event/add.vue-র মতোই (uuid -> crypto.randomUUID); শুধু ডিজাইন নতুন
const props = defineProps({
  onSuccess: {
    type: Function,
    required: true,
  },
});

const eventStore = useEventStore();

const title = ref<string>("");
const description = ref<string>("");
const location = ref<string>("");
const started_date = ref<string>("");
const start_time = ref<string>("");
const google_map_link = ref<string>("");
const capacity = ref<number | null>(null);
const has_abstract_submission = ref<boolean>(false);
const abstract_submission_instruction = ref<string>("");

const registration_categories = ref([
  {
    uuid: crypto.randomUUID(),
    name: "",
    registration_fee: 0,
    registration_currency: "BDT",
  },
]);

const duration = ref(0);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

const createEvent = async () => {
  errors.value = null;
  loading.value = true;

  try {
    const event = await eventStore.createEvent({
      name: title.value,
      description: description.value,
      location: location.value,
      started_date: started_date.value,
      start_time: start_time.value,
      google_map_link: google_map_link.value,
      duration: duration.value,
      registration_categories: registration_categories.value,
      capacity: capacity.value,
      has_abstract_submission: has_abstract_submission.value,
      abstract_submission_instruction: abstract_submission_instruction.value,
    } as any);
    props.onSuccess(event);
  } catch (err: any) {
    errors.value = err.response.data.errors ?? "Failed to create event.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <h2 class="text-lg font-extrabold text-ink-900">Event Properties</h2>

    <AdminEventFormNameInput v-model="title" :errors="errors?.name || []" />

    <div>
      <span class="ui-label">Description</span>
      <TextEditor v-model="description" />
      <p v-if="errors?.description" class="mt-1 text-sm text-red-600">
        {{ errors.description[0] }}
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <AdminEventFormStartDateInput v-model="started_date" :errors="errors?.started_date || []" />
      <AdminEventFormDurationInput v-model="duration" :errors="errors?.duration || []" />
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <label for="event-start-time" class="ui-label">Start Time</label>
        <input id="event-start-time" v-model="start_time" type="time" class="ui-input" placeholder="HH:MM" />
        <p v-if="errors?.start_time" class="mt-1 text-sm text-red-600">
          {{ errors.start_time[0] }}
        </p>
      </div>

      <!-- Event Seat Capacity -->
      <div>
        <label for="event-capacity" class="ui-label">Seat Capacity</label>
        <input
          id="event-capacity"
          v-model="capacity"
          type="number"
          placeholder="Enter seat capacity"
          class="ui-input"
        />
        <p v-if="errors?.capacity" class="mt-1 text-sm text-red-600">
          {{ errors.capacity[0] }}
        </p>
      </div>
    </div>

    <div>
      <label for="event-location" class="ui-label">Event Location</label>
      <input id="event-location" v-model="location" type="text" placeholder="Event Location" class="ui-input" />
    </div>

    <div>
      <label for="event-map" class="ui-label">Google Map Link</label>
      <input
        id="event-map"
        v-model="google_map_link"
        type="url"
        placeholder="https://maps.google.com/..."
        class="ui-input"
      />
      <p v-if="errors?.google_map_link" class="mt-1 text-sm text-red-600">
        {{ errors.google_map_link[0] }}
      </p>
    </div>

    <!-- Abstract Submittable Checkbox True / False -->
    <div class="border-t border-ink-100 pt-6">
      <label class="flex items-center gap-2 text-base font-extrabold text-ink-900">
        <input v-model="has_abstract_submission" type="checkbox" class="size-4 accent-brand-600" />
        Has Abstract Submission?
      </label>
      <div v-if="has_abstract_submission" class="mt-4">
        <span class="ui-label">Abstract Submission Instructions</span>
        <TextEditor v-model="abstract_submission_instruction" />
      </div>
    </div>

    <div class="border-t border-ink-100 pt-6">
      <h3 class="mb-4 text-lg font-extrabold text-ink-900">Registration Categories</h3>
      <AdminEventRegistrationCategoriesEditor v-model="registration_categories" :errors="errors" />
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" :disabled="loading" @click="createEvent">
        <span v-if="loading">Saving...</span>
        <span v-else>Save &amp; Next</span>
        <i class="far fa-arrow-right"></i>
      </button>
    </div>

    <p v-if="errors && typeof errors === 'string'" class="text-sm text-red-600">
      {{ errors }}
    </p>
  </div>
</template>
