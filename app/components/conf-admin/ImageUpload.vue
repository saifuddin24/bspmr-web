<script setup lang="ts">
const props = defineProps<{ modelValue?: string | null; folder: string; label?: string }>();
const emit = defineEmits<{ "update:modelValue": [value: string | null] }>();

const { upload, imageUrl, errorMessage } = useConferenceAdmin();
const { $swal } = useNuxtApp();
const uploading = ref(false);

async function onChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  uploading.value = true;
  try {
    emit("update:modelValue", await upload(file, props.folder));
  } catch (error) {
    $swal.fire("Upload failed", errorMessage(error), "error");
  } finally {
    uploading.value = false;
    input.value = "";
  }
}
</script>

<template>
  <div>
    <span v-if="label" class="ui-label">{{ label }}</span>
    <div class="flex flex-wrap items-center gap-3">
      <img
        v-if="modelValue"
        :src="imageUrl(modelValue) || undefined"
        class="size-16 rounded-xl border border-ink-200 object-cover"
        alt=""
      />
      <label class="ui-btn-outline cursor-pointer !px-4 !py-2">
        <i class="far" :class="uploading ? 'fa-spinner fa-spin' : 'fa-upload'"></i>
        {{ uploading ? "Uploading..." : modelValue ? "Change" : "Upload" }}
        <input type="file" accept="image/*" class="hidden" :disabled="uploading" @change="onChange" />
      </label>
      <button
        v-if="modelValue"
        type="button"
        class="text-sm font-bold text-red-600 hover:underline"
        @click="emit('update:modelValue', null)"
      >
        Remove
      </button>
    </div>
  </div>
</template>
