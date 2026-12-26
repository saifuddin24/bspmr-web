<script setup lang="ts">
// ভিডিও লিংকের তালিকা (যোগ/মুছা)। formData.videos সরাসরি mutate হয়, আগের ফর্মের মতোই;
// খালি থাকলে mount-এ একটা খালি ফিল্ড বসে।
const props = defineProps<{
  formData: any;
}>();

const addVideoField = () => {
  if (!Array.isArray(props.formData.videos)) {
    props.formData.videos = [];
  }
  props.formData.videos.push("");
};

const removeVideoField = (index: number) => {
  props.formData.videos.splice(index, 1);
};

onMounted(() => {
  if (!Array.isArray(props.formData.videos) || props.formData.videos.length === 0) {
    props.formData.videos = [""];
  }
});
</script>

<template>
  <div>
    <div class="mb-1.5 flex items-center justify-between gap-3">
      <span class="text-sm font-semibold text-ink-900">Video Links</span>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"
        @click="addVideoField"
      >
        <i class="far fa-plus"></i> Add link
      </button>
    </div>
    <div class="space-y-2">
      <div v-for="(link, index) in formData.videos" :key="index" class="flex items-center gap-2">
        <input
          v-model="formData.videos[index]"
          class="ui-input min-w-0 flex-1"
          type="text"
          placeholder="Video link"
        />
        <button
          type="button"
          aria-label="Remove video link"
          class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-50"
          @click="removeVideoField(index)"
        >
          <i class="far fa-trash"></i>
        </button>
      </div>
    </div>
  </div>
</template>
