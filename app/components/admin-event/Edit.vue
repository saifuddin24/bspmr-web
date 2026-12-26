<script setup lang="ts">
// লজিক আগের event/edit.vue-র মতোই; শুধু ডিজাইন নতুন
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
const start_time = ref<string>(eventStore.event?.start_time || "");
const location = ref<string>(eventStore.event?.location || "");
const google_map_link = ref<string>(eventStore.event?.google_map_link || "");
const properties = ref<EventPropertyInput[]>(eventStore.event?.event_properties || []);
const capacity = ref<number | null>(eventStore.event?.capacity || null);
const has_abstract_submission = ref<boolean>(eventStore.event?.has_abstract_submission || false);
const abstract_submission_instruction = ref<string>(eventStore.event?.abstract_submission_instruction || "");

const registration_categories = ref<any[]>(eventStore.event?.registration_categories || []);

type SignerForm = {
  name: string;
  designation?: string | null;
  sort_order?: number;
  signatureFile?: File | null;
  signature_image_path?: string | null;
  signature_image_url?: string | null;
};
const signers = reactive<SignerForm[]>(eventStore.event?.signers_with_url || []);

function addSigner() {
  signers.push({
    name: "",
    designation: "",
    sort_order: (signers.at(-1)?.sort_order ?? -1) + 1,
    signatureFile: null,
    signature_image_path: null,
    signature_image_url: null,
  });
}

function removeSigner(idx: number) {
  signers.splice(idx, 1);
}

function onSignerFile(idx: number, e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0] || null;
  const s = signers[idx]!;
  s.signatureFile = file;
  if (file) {
    s.signature_image_url = URL.createObjectURL(file);
    s.signature_image_path = null;
  }
}

const duration = ref(eventStore.event?.duration || 0);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

const createEvent = async () => {
  errors.value = null;
  loading.value = true;

  try {
    await eventStore.updateEvent(Number(route.params.id), {
      name: title.value,
      description: description.value,
      started_date: started_date.value,
      start_time: start_time.value,
      location: location.value,
      google_map_link: google_map_link.value,
      duration: duration.value,
      properties: properties.value,
      registration_categories: registration_categories.value,
      capacity: capacity.value,
      has_abstract_submission: has_abstract_submission.value,
      abstract_submission_instruction: abstract_submission_instruction.value,
      signers: signers.map((s) => ({
        name: s.name,
        designation: s.designation || "",
        sort_order: s.sort_order ?? 0,
        signatureFile: s.signatureFile || undefined,
        signature_image_path: s.signature_image_path || null,
        signature_image_url: s.signature_image_url || null,
      })),
    } as any);
    props.onSuccess();
  } catch (err: any) {
    errors.value = err.response.data.errors ?? "Failed to edit article.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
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

    <div class="border-t border-ink-100 pt-6">
      <h3 class="mb-4 text-lg font-extrabold text-ink-900">Form Properties</h3>
      <AdminEventPropertyInputManager v-model="properties" :errors="errors" />
    </div>

    <!-- Signers -->
    <div class="border-t border-ink-100 pt-6">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 class="text-lg font-extrabold text-ink-900">Signers</h3>
        <button type="button" class="ui-btn-outline px-4 py-2" @click="addSigner">
          <i class="far fa-plus"></i> Add signer
        </button>
      </div>

      <UiEmpty v-if="signers.length === 0" icon="fa-signature" message="No signers yet. Click “Add signer”." />

      <div v-else class="space-y-4">
        <div
          v-for="(s, i) in signers"
          :key="i"
          class="grid gap-4 rounded-xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:grid-cols-[160px_1fr_1fr_120px_auto]"
        >
          <div class="flex min-w-0 flex-col items-center justify-center gap-2 sm:col-span-2 lg:col-span-1">
            <div
              class="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border border-ink-200 bg-white"
            >
              <img
                v-if="s.signature_image_url"
                :src="s.signature_image_url"
                alt="Signature"
                class="max-h-24 object-contain"
              />
              <span v-else class="text-xs text-ink-400">No signature</span>
            </div>
            <input
              type="file"
              accept="image/*"
              class="block w-full text-xs text-ink-600 file:mr-2 file:rounded-full file:border-0 file:bg-ink-900 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
              @change="onSignerFile(i, $event)"
            />
          </div>

          <div class="min-w-0">
            <label class="ui-label">Name</label>
            <input v-model="s.name" type="text" class="ui-input bg-white" placeholder="e.g., Dr. Jane Doe" />
          </div>

          <div class="min-w-0">
            <label class="ui-label">Designation</label>
            <input v-model="s.designation" type="text" class="ui-input bg-white" placeholder="e.g., Convener" />
          </div>

          <div class="min-w-0">
            <label class="ui-label">Sort order</label>
            <input v-model.number="s.sort_order" type="number" min="0" class="ui-input bg-white" />
          </div>

          <div class="flex items-end justify-end sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-100"
              @click="removeSigner(i)"
            >
              <i class="far fa-trash-alt"></i> Remove
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" :disabled="loading" @click="createEvent">
        <span v-if="loading">Saving...</span>
        <span v-else>Save Event</span>
      </button>
    </div>

    <p v-if="errors && typeof errors === 'string'" class="text-sm text-red-600">
      {{ errors }}
    </p>
  </div>
</template>
