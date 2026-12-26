<script setup lang="ts">
const galleryStore = useGalleryStore();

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
const isEditModalOpen = ref(false);
const editForm = ref<any>({
  id: null,
  title: "",
  description: "",
  link: "",
  status: "",
});

const MAX_SIZE_MB = 8;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
const fileInput = ref<HTMLInputElement | null>(null);
const uploading = ref(false);

const formatSize = (bytes: number) => {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const handleFileUpload = (event: Event) => {
  const input = event.target as HTMLInputElement;
  successMessage.value = "";
  errorMessage.value = "";
  selectedFile.value = null;

  const file = input.files?.[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    errorMessage.value = "Only image files are allowed.";
    input.value = "";
    return;
  }

  if (file.size > MAX_SIZE_BYTES) {
    errorMessage.value = `"${file.name}" is ${formatSize(file.size)}. Maximum allowed size is ${MAX_SIZE_MB} MB.`;
    input.value = "";
    return;
  }

  selectedFile.value = file;
};

const uploadPhoto = async () => {
  successMessage.value = "";
  errorMessage.value = "";

  if (!selectedFile.value) {
    errorMessage.value = "Please select a photo to upload.";
    return;
  }

  uploading.value = true;
  try {
    const formData = new FormData();
    formData.append("photo", selectedFile.value);

    await galleryStore.uploadPhoto(formData);

    successMessage.value = "Photo uploaded successfully!";
    selectedFile.value = null;
    if (fileInput.value) fileInput.value.value = "";
  } catch (error: any) {
    errorMessage.value =
      error?.response?.data?.message || error?.data?.message || "Error uploading photo. Please try again.";
  } finally {
    uploading.value = false;
  }
};

const deletePhoto = async (id: number) => {
  if (confirm("Are you sure you want to delete this photo?")) {
    try {
      await galleryStore.deletePhoto(id);
    } catch (error) {
      console.error("Error deleting photo:", error);
    }
  }
};

const openEditModal = (photo: any) => {
  editForm.value = {
    id: photo.id,
    title: photo.title || "",
    description: photo.description || "",
    link: photo.link || "",
    status: photo.status,
  };
  isEditModalOpen.value = true;
};

const savePhotoDetails = async () => {
  try {
    await galleryStore.updatePhotoDetails(editForm.value.id, {
      title: editForm.value.title,
      description: editForm.value.description,
      link: editForm.value.link,
      status: editForm.value.status,
    });
    isEditModalOpen.value = false;
    successMessage.value = "Photo details updated successfully!";
  } catch (error) {
    errorMessage.value = "Failed to update photo details.";
  }
};

onMounted(async () => {
  await galleryStore.fetchGalleries();
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Photo Gallery"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Photo Gallery' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <!-- আপলোড -->
    <div class="ui-card p-5 md:p-8">
      <span class="ui-label">Upload a photo</span>
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          aria-label="Photo"
          class="ui-input min-w-0 flex-1 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-brand-700"
          @change="handleFileUpload"
        />
        <button type="button" class="ui-btn-primary shrink-0" :disabled="uploading || !selectedFile" @click="uploadPhoto">
          <i class="far fa-cloud-upload-alt"></i> {{ uploading ? "Uploading..." : "Upload" }}
        </button>
      </div>
      <p class="mt-2 text-xs text-ink-500">Allowed: JPG, PNG, GIF, WebP. Maximum size: {{ MAX_SIZE_MB }} MB.</p>
      <p v-if="selectedFile" class="mt-1 text-sm font-medium text-ink-700">
        Selected: {{ selectedFile.name }} ({{ formatSize(selectedFile.size) }})
      </p>
      <p v-if="successMessage" class="mt-3 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700">
        {{ successMessage }}
      </p>
      <p v-if="errorMessage" class="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">
        {{ errorMessage }}
      </p>
    </div>

    <LoaderCommon v-if="galleryStore.loading" />
    <UiEmpty v-else-if="galleryStore.error" tone="error" icon="fa-exclamation-triangle" :message="String(galleryStore.error)" />

    <div v-else-if="galleryStore.photos.length > 0" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="photo in galleryStore.photos" :key="photo.id" class="ui-card flex flex-col overflow-hidden">
        <img :src="photo.photo" alt="Photo" class="aspect-video w-full bg-ink-50 object-cover" />
        <div class="flex min-w-0 flex-1 flex-col gap-3 p-4">
          <dl class="space-y-1.5 text-sm">
            <div class="flex gap-2">
              <dt class="shrink-0 font-bold text-ink-900">Title:</dt>
              <dd class="min-w-0 break-words text-ink-700">{{ photo.title || "N/A" }}</dd>
            </div>
            <div class="flex gap-2">
              <dt class="shrink-0 font-bold text-ink-900">Description:</dt>
              <dd class="min-w-0 break-words text-ink-700">{{ photo.description || "N/A" }}</dd>
            </div>
            <div class="flex gap-2">
              <dt class="shrink-0 font-bold text-ink-900">Link:</dt>
              <dd class="min-w-0 break-all text-ink-700">
                <a
                  v-if="photo.link"
                  :href="photo.link"
                  target="_blank"
                  class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
                >
                  {{ photo.link }}
                </a>
                <span v-else>N/A</span>
              </dd>
            </div>
          </dl>
          <div class="mt-auto flex gap-2 border-t border-ink-100 pt-3">
            <button type="button" class="ui-btn-outline flex-1" @click="openEditModal(photo)">
              <i class="far fa-edit"></i> Edit
            </button>
            <button
              type="button"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
              @click="deletePhoto(photo.id)"
            >
              <i class="far fa-trash"></i> Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <UiEmpty v-else icon="fa-image" message="No photos found" />

    <!-- সম্পাদনা মডাল -->
    <OverlyModal v-if="isEditModalOpen" @click.self="isEditModalOpen = false">
      <form class="space-y-4 p-6" @submit.prevent="savePhotoDetails">
        <h2 class="text-xl font-extrabold text-ink-900">Edit Photo Details</h2>

        <input v-model="editForm.title" type="text" placeholder="Title" aria-label="Title" class="ui-input" />
        <textarea
          v-model="editForm.description"
          placeholder="Description"
          aria-label="Description"
          rows="3"
          class="ui-input"
        ></textarea>
        <input v-model="editForm.link" type="text" placeholder="Link (optional)" aria-label="Link" class="ui-input" />

        <select v-model="editForm.status" class="ui-input" aria-label="Status">
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="ui-btn-outline" @click="isEditModalOpen = false">Cancel</button>
          <button type="submit" class="ui-btn-primary">Save</button>
        </div>
      </form>
    </OverlyModal>
  </div>
</template>
