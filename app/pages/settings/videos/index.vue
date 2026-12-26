<script setup lang="ts">
const videoStore = useVideoStore();

const successMessage = ref("");
const errorMessage = ref("");

const selectedFile = ref<File | null>(null);

definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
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
  status: "",
});

const handleFileUpload = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    selectedFile.value = input.files[0];
  }
};

const deleteVideo = async (id: number) => {
  if (confirm("Are you sure you want to delete this video?")) {
    try {
      await videoStore.deleteVideo(id);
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
    status: video.status || "",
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
    formData.append("status", editForm.value.status || "Pending");

    await videoStore.saveVideoDetails(editForm.value.id, formData);

    isModalOpen.value = false;
    successMessage.value = "Video details updated successfully!";
    editForm.value = {
      id: null,
      title: "",
      link: "",
      thumbnail: "",
      description: "",
      status: "",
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
    status: "",
  };
};

onMounted(async () => {
  await videoStore.fetchAllVideos();
});

const statusTone = (status?: string) => {
  switch (status) {
    case "Pending":
      return "bg-amber-50 text-amber-700";
    case "Published":
      return "bg-green-50 text-green-700";
    case "Rejected":
      return "bg-red-50 text-red-700";
    case "Archived":
      return "bg-ink-100 text-ink-600";
    default:
      return "bg-ink-50 text-ink-600";
  }
};
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Videos"
      subtitle="Review and manage videos shown on the website."
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Settings', to: '/settings' }, { label: 'Videos' }]"
    >
      <BackButton />
      <button type="button" class="ui-btn-primary" @click="isModalOpen = !isModalOpen">
        <i class="far fa-plus"></i> Add
      </button>
    </UiPanelHead>

    <div v-if="successMessage || errorMessage" class="space-y-2">
      <p v-if="successMessage" class="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
        {{ successMessage }}
      </p>
      <p v-if="errorMessage" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
        {{ errorMessage }}
      </p>
    </div>

    <LoaderCommon v-if="videoStore.loading" />

    <UiEmpty v-else-if="videoStore.error" tone="error" icon="fa-exclamation-triangle" :message="videoStore.error" />

    <div v-else-if="videoStore.videos.length > 0" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div v-for="video in videoStore.videos" :key="video.id" class="ui-card flex flex-col overflow-hidden">
        <img
          v-if="video.thumbnail"
          :src="video.thumbnail"
          alt="Thumbnail"
          class="aspect-video w-full bg-ink-100 object-cover"
        />
        <div v-else class="flex aspect-video w-full items-center justify-center bg-ink-100 text-ink-300">
          <i class="far fa-video text-3xl"></i>
        </div>

        <div class="flex flex-1 flex-col space-y-2 p-4 text-sm">
          <div class="flex items-start justify-between gap-3">
            <h2 class="min-w-0 text-base font-bold text-ink-900">{{ video.title || "N/A" }}</h2>
            <span :class="['shrink-0 rounded-full px-2.5 py-1 text-xs font-bold', statusTone(video.status)]">
              {{ video.status || "N/A" }}
            </span>
          </div>
          <p class="text-ink-700"><strong class="text-ink-900">Description:</strong> {{ video.description || "N/A" }}</p>
          <p class="min-w-0 break-all text-ink-700">
            <strong class="text-ink-900">Link:</strong>
            <a
              v-if="video.link"
              :href="video.link"
              target="_blank"
              class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              >{{ video.link }}</a
            >
            <span v-else>N/A</span>
          </p>
          <p class="text-ink-700"><strong class="text-ink-900">Visible To:</strong> {{ video.available_for }}</p>
          <p v-if="video?.member?.user" class="text-ink-700">
            <strong class="text-ink-900">By:</strong> {{ video?.member?.user.name }}
          </p>
          <div class="mt-auto flex gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline flex-1 px-4 py-2 text-xs" @click="openEditModal(video)">
              <i class="far fa-edit"></i> Edit
            </button>
            <button
              type="button"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
              @click="deleteVideo(video.id)"
            >
              <i class="far fa-trash"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <UiEmpty v-else icon="fa-video" message="No videos found" />

    <!-- Edit Modal -->
    <OverlyModal v-if="isModalOpen" class="*:max-w-md">
      <form class="space-y-4 p-5 md:p-6" @submit.prevent="saveVideo">
        <h2 class="text-lg font-extrabold text-ink-900">Create / Update Form</h2>

        <input v-model="editForm.title" type="text" placeholder="Title" aria-label="Title" class="ui-input" />

        <input v-model="editForm.link" type="url" placeholder="Youtube Link" aria-label="Youtube Link" class="ui-input" />

        <div v-if="editForm.thumbnail">
          <img :src="editForm.thumbnail" alt="Thumbnail" class="aspect-video w-full rounded-xl object-cover" />
        </div>

        <input type="file" aria-label="Thumbnail" class="ui-input" @change="handleFileUpload" />

        <textarea
          v-model="editForm.description"
          placeholder="Description"
          aria-label="Description"
          rows="3"
          class="ui-input"
        ></textarea>

        <select v-model="editForm.available_for" aria-label="Available for" class="ui-input" required>
          <option value="">--Available For--</option>
          <option value="Public">Public</option>
          <option value="Member">Member</option>
        </select>

        <select v-model="editForm.status" aria-label="Status" class="ui-input" required>
          <option value="">--Status--</option>
          <option
            v-for="status in ['Pending', 'Published', 'Archived', 'Rejected']"
            :key="status"
            :value="status"
            :selected="editForm.status === status"
          >
            {{ status }}
          </option>
        </select>

        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="ui-btn-outline" @click="closeModal">Cancel</button>
          <button type="submit" class="ui-btn-primary">Save</button>
        </div>
      </form>
    </OverlyModal>
  </div>
</template>
