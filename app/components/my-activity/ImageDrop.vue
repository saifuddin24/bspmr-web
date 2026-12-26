<script setup lang="ts">
// ছবি আপলোড (drag & drop + ক্লিক) ও প্রিভিউ। লজিক আগের news/academic ফর্মের মতোই:
// formData.images (নতুন File) ও formData.existingImages (সার্ভারের URL) সরাসরি mutate হয়।
const props = defineProps<{
  formData: any;
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);

const pushFiles = (files?: FileList | null) => {
  if (files && files.length > 0) {
    if (!Array.isArray(props.formData.images)) {
      props.formData.images = [];
    }
    props.formData.images.push(...Array.from(files));
  }
};

const handleImageChange = (e: Event) => {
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

const imagePreviews = computed(() => {
  const previews: { src: string; isExisting: boolean }[] = [];

  if (Array.isArray(props.formData.existingImages)) {
    props.formData.existingImages.forEach((url: string) => {
      previews.push({ src: url, isExisting: true });
    });
  }

  if (Array.isArray(props.formData.images)) {
    props.formData.images.forEach((img: any) => {
      if (img instanceof File) {
        previews.push({ src: URL.createObjectURL(img), isExisting: false });
      }
    });
  }

  return previews;
});

const removeExistingImage = (index: number) => {
  props.formData.existingImages.splice(index, 1);
};

const removeNewImage = (index: number) => {
  props.formData.images.splice(index, 1);
};
</script>

<template>
  <div>
    <span class="ui-label">Images</span>

    <div
      role="button"
      tabindex="0"
      :class="[
        'cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-colors focus:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100',
        isDragging ? 'border-brand-500 bg-brand-50' : 'border-ink-200 bg-ink-50 hover:border-brand-400',
      ]"
      @drop="handleDrop"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @click="fileInput?.click()"
      @keydown.enter.prevent="fileInput?.click()"
    >
      <input ref="fileInput" type="file" multiple class="hidden" accept="image/*" @change="handleImageChange" />

      <div class="flex flex-col items-center justify-center gap-2">
        <span class="flex size-12 items-center justify-center rounded-full bg-white text-xl text-brand-600 shadow-sm">
          <i class="far fa-cloud-upload-alt"></i>
        </span>
        <p class="text-sm text-ink-600">
          <span class="font-bold text-brand-700">Click to upload</span> or drag and drop
        </p>
        <p class="text-xs text-ink-500">PNG, JPG, GIF (Max 10MB)</p>
      </div>
    </div>

    <div v-if="imagePreviews.length > 0" class="mt-4">
      <p class="mb-2 text-sm font-bold text-ink-900">Selected Images ({{ imagePreviews.length }})</p>
      <div class="flex flex-wrap gap-3">
        <div v-for="(image, index) in imagePreviews" :key="index" class="relative">
          <div class="size-20 overflow-hidden rounded-xl border border-ink-100 bg-ink-50">
            <img :src="image.src" alt="Selected image" class="size-full object-cover" />
          </div>

          <button
            v-if="image.isExisting"
            type="button"
            aria-label="Remove image"
            class="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand-600 text-white shadow transition-colors hover:bg-brand-700"
            @click.stop="removeExistingImage(index)"
          >
            <i class="far fa-times text-xs"></i>
          </button>

          <button
            v-else
            type="button"
            aria-label="Remove image"
            class="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand-600 text-white shadow transition-colors hover:bg-brand-700"
            @click.stop="removeNewImage(index - (props.formData.existingImages?.length || 0))"
          >
            <i class="far fa-times text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
