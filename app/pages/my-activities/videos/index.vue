<script setup lang="ts">
const videoStore = useVideoStore();
const { $swal } = useNuxtApp();

const successMessage = ref("");
const errorMessage = ref("");

const selectedFile = ref<File | null>(null);

definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

// Edit modal state
const isModalOpen = ref(false);
const editForm = ref<any>({
  id: null,
  title: "",
  link: "",
  thumbnail: "",
  description: "",
  available_for: "",
});

const handleFileUpload = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    selectedFile.value = input.files[0];
  }
};

const deleteVideo = async (id: number) => {
  // আগে native confirm() ছিল; একই প্রশ্ন, এখন $swal দিয়ে
  const res = await $swal.fire({
    title: "Are you sure you want to delete this video?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete",
  });
  if (res.isConfirmed) {
    try {
      await videoStore.deleteVideo(id);
      // store delete-এর পর পাবলিক লিস্ট লোড করে, তাই নিজের ভিডিও আবার আনছি
      await videoStore.fetchMyVideos();
    } catch (error) {
      console.error("Error deleting video:", error);
    }
  }
};

const openEditModal = (video: any) => {
  editForm.value = {
    id: video.id,
    title: video.title || "",
    link: video.link || "",
    thumbnail: video.thumbnail || "",
    description: video.description || "",
    available_for: video.available_for || "",
  };
  isModalOpen.value = true;
};

const saveVideo = async () => {
  try {
    const formData = new FormData();
    formData.append("id", editForm.value.id || "");
    formData.append("title", editForm.value.title || "");
    formData.append("link", editForm.value.link || "");
    formData.append("description", editForm.value.description || "");

    if (selectedFile.value) {
      formData.append("thumbnail", selectedFile.value); // only if it's a file
    }
    formData.append("available_for", editForm.value.available_for || "Public");

    await videoStore.saveMyVideoDetails(editForm.value.id, formData);

    isModalOpen.value = false;
    successMessage.value = "Video details updated successfully!";
    editForm.value = {
      id: null,
      title: "",
      link: "",
      thumbnail: "",
      description: "",
      available_for: "",
    };
  } catch (error) {
    errorMessage.value = "Failed to update video details.";
  }
};

const closeModal = () => {
  isModalOpen.value = false;
  editForm.value = {
    id: null,
    title: "",
    link: "",
    thumbnail: "",
    description: "",
    available_for: "",
  };
};

onMounted(async () => {
  await videoStore.fetchMyVideos();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Videos"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Videos' },
      ]"
    >
      <BackButton />
      <button type="button" class="ui-btn-primary" @click="isModalOpen = !isModalOpen">
        <i class="far fa-plus"></i> Add
      </button>
    </UiPanelHead>

    <div v-if="successMessage || errorMessage" class="space-y-2">
      <p
        v-if="successMessage"
        class="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700"
      >
        {{ successMessage }}
      </p>
      <p
        v-if="errorMessage"
        class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
      >
        {{ errorMessage }}
      </p>
    </div>

    <LoaderCommon v-if="videoStore.loading" />

    <UiEmpty v-else-if="videoStore.error" tone="error" :message="videoStore.error" />

    <div v-else-if="videoStore.videos.length > 0" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="video in videoStore.videos" :key="video.id" class="ui-card flex flex-col overflow-hidden">
        <img
          v-if="video.thumbnail"
          :src="video.thumbnail"
          alt="Thumbnail"
          class="aspect-video w-full object-cover"
        />
        <div v-else class="flex aspect-video w-full items-center justify-center bg-ink-100 text-3xl text-ink-300">
          <i class="far fa-video"></i>
        </div>
        <div class="flex flex-1 flex-col gap-3 p-5">
          <dl class="min-w-0 flex-1 space-y-1.5 text-sm text-ink-700">
            <div>
              <dt class="mr-1 inline font-bold text-ink-900">Title:</dt>
              <dd class="inline break-words">{{ video.title || "N/A" }}</dd>
            </div>
            <div>
              <dt class="mr-1 inline font-bold text-ink-900">Description:</dt>
              <dd class="inline break-words">{{ video.description || "N/A" }}</dd>
            </div>
            <div>
              <dt class="mr-1 inline font-bold text-ink-900">Link:</dt>
              <dd class="inline break-all">
                <a
                  v-if="video.link"
                  :href="video.link"
                  target="_blank"
                  rel="noopener"
                  class="font-semibold text-brand-700 hover:underline"
                  >{{ video.link }}</a
                >
                <span v-else>N/A</span>
              </dd>
            </div>
            <div>
              <dt class="mr-1 inline font-bold text-ink-900">Visible To:</dt>
              <dd class="inline">{{ video.available_for }}</dd>
            </div>
          </dl>
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline flex-1 !py-2" @click="openEditModal(video)">
              <i class="far fa-edit"></i> Edit
            </button>
            <button
              type="button"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2 text-sm font-bold text-red-700 transition-colors hover:bg-red-600 hover:text-white"
              @click="deleteVideo(video.id)"
            >
              <i class="far fa-trash"></i> Delete
            </button>
          </div>
        </div>
      </article>
    </div>

    <UiEmpty v-else icon="fa-video" message="No videos found" />

    <!-- Create / Update modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"
    >
      <form
        class="max-h-full w-full max-w-md space-y-4 overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl md:p-8"
        @submit.prevent="saveVideo"
      >
        <h2 class="text-xl font-extrabold text-ink-900">Create / Update Form</h2>

        <input v-model="editForm.title" type="text" placeholder="Title" aria-label="Title" class="ui-input" />

        <input v-model="editForm.link" type="url" placeholder="Youtube Link" aria-label="Youtube Link" class="ui-input" />

        <img
          v-if="editForm.thumbnail"
          :src="editForm.thumbnail"
          alt="Thumbnail"
          class="aspect-video w-full rounded-xl object-cover"
        />

        <input
          type="file"
          aria-label="Thumbnail"
          class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"
          @change="handleFileUpload"
        />

        <textarea
          v-model="editForm.description"
          placeholder="Description"
          aria-label="Description"
          rows="3"
          class="ui-input"
        ></textarea>

        <select v-model="editForm.available_for" class="ui-input" aria-label="Available For" required>
          <option value="">--Available For--</option>
          <option value="Public">Public</option>
          <option value="Member">Member</option>
        </select>

        <div class="flex justify-end gap-3 pt-2">
          <button class="ui-btn-outline" type="button" @click="closeModal">Cancel</button>
          <button class="ui-btn-primary" type="submit">Save</button>
        </div>
      </form>
    </div>
  </div>
</template>
