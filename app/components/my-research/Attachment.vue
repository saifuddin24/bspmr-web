<script setup lang="ts">
// লিস্টের Attachment কলাম: ফাইল থাকলে View + Replace, না থাকলে Attachment বাটন (আগের লজিকই)
defineProps<{ file?: string | null; fileName?: string | null }>();
const emit = defineEmits<{ (e: "pick"): void }>();
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <template v-if="file">
      <a
        :href="file"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline"
      >
        <i class="far fa-file-alt"></i> View File
      </a>
      <button
        type="button"
        class="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
        @click="emit('pick')"
      >
        Replace
      </button>
    </template>
    <template v-else>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-brand-700"
        @click="emit('pick')"
      >
        <i class="far fa-paperclip"></i> Attachment
      </button>
      <span v-if="fileName" class="text-xs text-ink-600">{{ fileName }}</span>
    </template>
  </div>
</template>
