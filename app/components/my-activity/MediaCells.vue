<script setup lang="ts">
// লিস্টের Images + Videos কলাম (news ও academic দুই লিস্টেই একই)
defineProps<{
  item: any;
  part: "images" | "videos";
}>();
</script>

<template>
  <template v-if="part === 'images'">
    <div v-if="item.images?.length" class="flex flex-wrap gap-1.5">
      <img
        v-for="(img, i) in item.images"
        :key="i"
        :src="img"
        alt="Uploaded image"
        class="size-10 rounded-lg border border-ink-100 object-cover"
      />
    </div>
    <span v-else class="text-ink-500">N/A</span>
  </template>
  <template v-else>
    <ul v-if="item.videos?.length" class="space-y-1">
      <li v-for="(link, i) in item.videos" :key="i">
        <a :href="link" target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">
          Video {{ i + 1 }}
        </a>
      </li>
    </ul>
    <span v-else class="text-ink-500">N/A</span>
  </template>
</template>
