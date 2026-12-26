<script setup lang="ts">
// লজিক আগের event/show.vue-র মতোই (alert/confirm -> $swal); শুধু ডিজাইন নতুন
const props = defineProps<{
  event: any;
  loading: boolean;
  error: string | null;
  onSuccess?: Function;
}>();

const emit = defineEmits(["deleteSuccess"]);

const { $swal } = useNuxtApp();
const eventStore = useEventStore();
const errors = ref();
const formLoading = ref(false);
const deleteModal = ref(false);

// File upload state
const imagePreview = ref<string | null>(null);
const selectedFile = ref<File | null>(null);
const uploadProgress = ref(0);
const isUploading = ref(false);

// Format time in 12-hour format
const formatTime12Hour = (timeString: string) => {
  if (!timeString) return "";
  const [hours, minutes] = timeString.split(":");
  const hour = parseInt(hours!);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

// Handle file selection
const handleFileUpload = (event: Event) => {
  const fileInput = event.target as HTMLInputElement;
  const file = fileInput?.files?.[0];

  if (file) {
    // Validate file type and size
    if (!file.type.match("image.*")) {
      $swal.fire("Invalid file", "Please select an image file", "warning");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      // 5MB limit
      $swal.fire("File too large", "File size should be less than 5MB", "warning");
      return;
    }

    selectedFile.value = file;
    imagePreview.value = URL.createObjectURL(file);
  }
};

// Upload cover photo to server
const uploadCoverPhoto = async () => {
  if (!selectedFile.value) return;

  isUploading.value = true;
  uploadProgress.value = 0;

  const formData = new FormData();
  formData.append("cover_photo", selectedFile.value);

  try {
    await eventStore.uploadCoverPhoto(Number(props.event.id), formData, {
      onUploadProgress: (progressEvent: any) => {
        if (progressEvent.total) {
          uploadProgress.value = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        }
      },
    } as any);

    // Refresh event data after successful upload
    await eventStore.fetchEvent(Number(props.event.id));
    $swal.fire("Success", "Cover photo uploaded successfully!", "success");
  } catch (err: any) {
    $swal.fire("Error", err.response?.data?.message || "Failed to upload photo!", "error");
  } finally {
    isUploading.value = false;
    uploadProgress.value = 0;
  }
};

// Publish event
async function publishEvent() {
  const res = await $swal.fire({
    title: "Publish this event?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Publish",
  });
  if (res.isConfirmed) {
    errors.value = null;
    formLoading.value = true;

    try {
      await eventStore.publishEvent(Number(props.event.id));
      props.onSuccess?.();
    } catch (err: any) {
      errors.value = err.response.data.errors ?? "Failed to publish event.";
    } finally {
      formLoading.value = false;
    }
  }
}

function handleEventDelete() {
  deleteModal.value = true;
}
</script>

<template>
  <div class="space-y-6">
    <LoaderCommon v-if="loading" />

    <!-- Error State -->
    <UiEmpty v-if="error" tone="error" icon="fa-exclamation-triangle" :message="`Error loading event: ${error}`" />

    <template v-if="!loading && !error && event">
      <!-- Cover Photo Section -->
      <section class="ui-card p-5 md:p-8">
        <h2 class="mb-5 text-lg font-extrabold text-ink-900">Event Cover Photo</h2>

        <div class="grid gap-6 md:grid-cols-2">
          <!-- Current Cover Photo -->
          <div class="min-w-0">
            <h3 class="ui-label">Current Cover</h3>
            <div class="h-52 overflow-hidden rounded-xl bg-ink-50">
              <img v-if="event.cover_photo" :src="event.cover_photo" alt="Current Cover" class="size-full object-cover" />
              <div v-else class="flex size-full items-center justify-center text-ink-300">
                <i class="far fa-image text-4xl"></i>
              </div>
            </div>
          </div>

          <!-- Upload New Cover -->
          <div class="min-w-0 space-y-4">
            <h3 class="ui-label">Upload New Cover</h3>
            <label
              for="cover-photo"
              class="block cursor-pointer rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50 p-6 text-center transition-colors hover:border-brand-400 focus-within:border-brand-500"
            >
              <i class="far fa-cloud-upload mb-2 text-3xl text-brand-600"></i>
              <p class="text-sm font-semibold text-ink-700">Click to select an image</p>
              <p class="mt-1 text-xs text-ink-500">JPEG, PNG (Max 5MB)</p>
              <input id="cover-photo" type="file" accept="image/*" class="sr-only" @change="handleFileUpload" />
            </label>

            <!-- Preview and Upload Button -->
            <div v-if="imagePreview" class="space-y-3">
              <div class="h-32 overflow-hidden rounded-xl bg-ink-50">
                <img :src="imagePreview" alt="Preview" class="size-full object-cover" />
              </div>

              <!-- Progress Bar -->
              <div v-if="isUploading" class="h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
                <div class="h-full rounded-full bg-brand-600 transition-all" :style="`width: ${uploadProgress}%`"></div>
              </div>

              <button type="button" class="ui-btn-primary w-full" :disabled="isUploading" @click="uploadCoverPhoto">
                <i class="far fa-upload"></i>
                <span v-if="isUploading">Uploading... ({{ uploadProgress }}%)</span>
                <span v-else>Upload Cover Photo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Event Details Section -->
      <section class="ui-card p-5 md:p-8">
        <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div class="min-w-0">
            <h2 class="text-2xl font-extrabold leading-tight text-ink-900">{{ event.name }}</h2>
            <div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-600">
              <span>
                <i class="far fa-calendar-alt mr-1.5"></i>
                {{ new Date(event.started_date).toLocaleDateString("en-GB") }}
                <span v-if="event.start_time">• {{ formatTime12Hour(event.start_time) }}</span>
              </span>

              <span>
                <i class="far fa-clock mr-1.5"></i>
                {{ event.duration || 1 }}
                {{ event.duration > 1 ? "days" : "day" }}
              </span>

              <span
                class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold"
                :class="event.published_at ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'"
              >
                <i class="fas fa-circle text-[7px]"></i>
                {{ event.published_at ? "Published" : "Draft" }}
              </span>
            </div>
          </div>

          <div v-if="!event.published_at" class="flex flex-wrap gap-3">
            <button type="button" class="ui-btn-primary" @click.prevent="publishEvent">
              <i class="far fa-check-circle"></i> Publish Now
            </button>
            <NuxtLink :to="`/event-list/${event.id}/publish-on-date`" class="ui-btn-outline">
              <i class="far fa-calendar-alt"></i> Schedule
            </NuxtLink>
          </div>
        </div>

        <!-- Event Description -->
        <div class="prose-bspmr mt-6" v-html="event.description"></div>

        <div v-if="event.has_abstract_submission" class="mt-6 border-t border-ink-100 pt-6">
          <h3 class="mb-2 text-lg font-extrabold text-ink-900">Abstract Submission Instructions</h3>
          <div class="prose-bspmr" v-html="event.abstract_submission_instruction"></div>
        </div>

        <!-- Location Section -->
        <div v-if="event.location" class="mt-6 rounded-xl border border-ink-100 bg-ink-50 p-4 md:p-5">
          <h3 class="mb-2 flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <i class="far fa-map-marker-alt text-brand-600"></i>
            Event Location
          </h3>
          <p class="text-ink-700">{{ event.location }}</p>

          <div v-if="event.google_map_link" class="mt-4">
            <iframe
              :src="event.google_map_link"
              width="100%"
              height="300"
              style="border: 0"
              allowfullscreen
              loading="lazy"
              class="rounded-xl"
            ></iframe>
          </div>
        </div>
      </section>

      <!-- Registration Categories -->
      <AdminEventRegistrationCategory :event-id="event.id" />

      <!-- Action Buttons -->
      <div class="flex flex-wrap gap-3">
        <NuxtLink :to="`/event-list`" class="ui-btn-outline">
          <i class="far fa-arrow-left"></i> Back to Events
        </NuxtLink>
        <NuxtLink :to="`/event-list/${event.id}/edit`" class="ui-btn-outline">
          <i class="far fa-edit"></i> Edit Event
        </NuxtLink>
        <NuxtLink :to="`/event-list/${event.id}/edit-properties`" class="ui-btn-outline">
          <i class="far fa-cog"></i> Edit Form Fields
        </NuxtLink>
        <NuxtLink :to="`/event-list/${event.id}/duplicate`" class="ui-btn-outline" target="_blank">
          <i class="far fa-copy"></i> Duplicate
        </NuxtLink>
        <button
          type="button"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
          @click="handleEventDelete"
        >
          <i class="far fa-trash-alt"></i> Delete
        </button>
      </div>
    </template>
  </div>

  <AdminEventDeleteModal
    v-if="deleteModal"
    :event="event"
    @close="deleteModal = false"
    @delete-success="() => emit('deleteSuccess')"
  />
</template>
