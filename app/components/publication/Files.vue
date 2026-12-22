<script setup lang="ts">
// প্রকাশনার ফাইল (image / pdf / doc / অন্য) দেখানোর অংশ। আগের [id].vue-তে একই ব্লক দুইবার ছিল,
// এখানে একবারে রাখা হয়েছে; রেন্ডার লজিক একই।
defineProps<{ files?: string[] }>();

// file type check
const isImage = (url: string) => /\.(jpeg|jpg|png|webp|gif)$/i.test(url);
const isPdf = (url: string) => /\.pdf$/i.test(url);
const isDoc = (url: string) => /\.(doc|docx)$/i.test(url);
</script>

<template>
  <div v-if="files?.length" class="space-y-4">
    <div v-for="(file, i) in files" :key="i" class="overflow-hidden rounded-xl border border-ink-100">
      <img v-if="isImage(file)" :src="file" class="max-h-[400px] w-full object-contain" />
      <iframe v-else-if="isPdf(file)" :src="file" class="h-[500px] w-full" frameborder="0"></iframe>
      <iframe
        v-else-if="isDoc(file)"
        :src="`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(file)}`"
        class="h-[500px] w-full"
        frameborder="0"
      ></iframe>
      <a v-else :href="file" target="_blank" class="flex items-center gap-2 px-4 py-3 text-sm font-bold text-brand-700 hover:underline">
        <i class="far fa-file-download"></i> Download File
      </a>
    </div>
  </div>
  <p v-else class="text-sm text-ink-600">No files available.</p>
</template>
