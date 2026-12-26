<script setup lang="ts">
// আগের publication/Form.vue-র লজিক অপরিবর্তিত (formData সরাসরি mutate); শুধু ডিজাইন নতুন
const props = defineProps<{
  formData: any;
  isEdit?: boolean;
  onSubmit: () => void;
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);

const pushFiles = (files?: FileList | null) => {
  if (files && files.length > 0) {
    if (!Array.isArray(props.formData.contents)) {
      props.formData.contents = [];
    }
    props.formData.contents.push(...Array.from(files));
  }
};

const handleFileChange = (e: Event) => {
  pushFiles((e.target as HTMLInputElement).files);
};

const handleDrop = (e: DragEvent) => {
  e.preventDefault();
  isDragging.value = false;
  pushFiles(e.dataTransfer?.files);
};

const handleDragOver = (e: DragEvent) => {
  e.preventDefault();
  isDragging.value = true;
};
const handleDragLeave = () => {
  isDragging.value = false;
};

const removeExistingFile = (index: number) => {
  props.formData.existingContents.splice(index, 1);
};
const removeNewFile = (index: number) => {
  props.formData.contents.splice(index, 1);
};

const filePreviews = computed(() => {
  const previews: { name: string; url?: string; isExisting: boolean }[] = [];

  if (Array.isArray(props.formData.existingContents)) {
    props.formData.existingContents.forEach((url: string) => {
      previews.push({
        name: url.split("/").pop() || "File",
        url,
        isExisting: true,
      });
    });
  }

  if (Array.isArray(props.formData.contents)) {
    props.formData.contents.forEach((file: any) => {
      if (file instanceof File) {
        previews.push({
          name: file.name,
          url: URL.createObjectURL(file),
          isExisting: false,
        });
      }
    });
  }

  return previews;
});

const thumbnailPreview = computed(() => {
  if (props.formData.thumbnail instanceof File) {
    return URL.createObjectURL(props.formData.thumbnail);
  }
  return props.formData.thumbnailUrl || null;
});
</script>

<template>
  <div class="ui-card space-y-6 p-5 md:p-8">
    <div>
      <label for="pub-title" class="ui-label">Title</label>
      <input id="pub-title" v-model="formData.title" class="ui-input" type="text" />
    </div>

    <div>
      <span class="ui-label">Description</span>
      <TextEditor v-model="formData.description" />
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <!-- Thumbnail -->
      <div>
        <label for="pub-thumb" class="ui-label">Thumbnail</label>
        <input
          id="pub-thumb"
          type="file"
          accept="image/*"
          class="ui-input"
          @change="(e: any) => (formData.thumbnail = e.target.files[0])"
        />
        <div v-if="thumbnailPreview" class="mt-3">
          <img
            :src="thumbnailPreview"
            alt="thumbnail"
            class="size-24 rounded-xl border border-ink-100 object-cover"
          />
        </div>
      </div>

      <div>
        <label for="pub-price" class="ui-label">Price</label>
        <input id="pub-price" v-model="formData.price" type="number" class="ui-input" />
      </div>
    </div>

    <!-- Contents upload -->
    <div>
      <span class="ui-label">Files (PDF, DOC, Images)</span>

      <div
        role="button"
        tabindex="0"
        class="cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all"
        :class="isDragging ? 'border-brand-500 bg-brand-50' : 'border-ink-200 bg-ink-50 hover:border-brand-400'"
        @drop="handleDrop"
        @dragover="handleDragOver"
        @dragleave="handleDragLeave"
        @click="fileInput?.click()"
        @keydown.enter.prevent="fileInput?.click()"
      >
        <input
          ref="fileInput"
          type="file"
          multiple
          class="hidden"
          accept=".jpg,.jpeg,.png,.gif,.webp,.pdf,.doc,.docx"
          @change="handleFileChange"
        />
        <div class="flex flex-col items-center justify-center gap-2">
          <i class="far fa-file-upload text-3xl text-brand-600"></i>
          <p class="text-sm text-ink-700">
            <span class="font-bold text-brand-700">Click to upload</span> or drag and drop
          </p>
          <p class="text-xs text-ink-500">PDF, DOC, Images (Max 100MB)</p>
        </div>
      </div>

      <!-- Previews -->
      <div v-if="filePreviews.length > 0" class="mt-4">
        <h4 class="mb-2 text-sm font-semibold text-ink-900">
          Selected Files ({{ filePreviews.length }})
        </h4>
        <ul class="space-y-2">
          <li
            v-for="(file, index) in filePreviews"
            :key="index"
            class="flex items-center justify-between gap-3 rounded-xl border border-ink-100 bg-ink-50 px-3 py-2"
          >
            <a
              v-if="file.url"
              :href="file.url"
              target="_blank"
              class="min-w-0 truncate text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
            >
              {{ file.name }}
            </a>
            <span v-else class="min-w-0 truncate text-sm">{{ file.name }}</span>
            <button
              type="button"
              aria-label="Remove file"
              class="flex size-8 shrink-0 items-center justify-center rounded-full border border-red-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"
              @click.stop="
                file.isExisting
                  ? removeExistingFile(index)
                  : removeNewFile(index - (props.formData.existingContents?.length || 0))
              "
            >
              <i class="far fa-trash"></i>
            </button>
          </li>
        </ul>
      </div>
    </div>

    <div>
      <label for="pub-status" class="ui-label">Status</label>
      <select id="pub-status" v-model="formData.status" class="ui-input">
        <option value="" disabled>Select Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>

    <div class="flex justify-end border-t border-ink-100 pt-5">
      <button type="button" class="ui-btn-primary" @click="onSubmit">
        {{ isEdit ? "Update Publication" : "Create Publication" }}
      </button>
    </div>
  </div>
</template>
