<script setup lang="ts">
// আগের publication/Card.vue-র লজিক হুবহু; শুধু ডিজাইন নতুন
defineProps<{
  publication: any;
}>();
</script>

<template>
  <div
    class="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
  >
    <div class="aspect-[4/3] overflow-hidden bg-ink-50">
      <img
        v-if="publication.thumbnail"
        :src="publication.thumbnail"
        :alt="publication.title"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div v-else class="flex size-full flex-col items-center justify-center gap-2 text-ink-300">
        <i class="far fa-book text-4xl"></i>
        <span class="text-xs font-semibold text-ink-400">No Image</span>
      </div>
    </div>

    <div class="flex grow flex-col p-5">
      <h3 class="line-clamp-1 text-lg font-bold text-ink-900">
        {{ publication.title }}
      </h3>
      <!-- v-html তাই <div>; line-clamp এই div-এই, padding বাইরের wrapper-এ -->
      <div class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-600" v-html="`${publication.description}`"></div>

      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <span
          class="rounded-full px-3 py-1 text-xs font-bold"
          :class="publication.price > 0 ? 'bg-brand-50 text-brand-700' : 'bg-green-100 text-green-700'"
        >
          {{ publication.price > 0 ? `৳ ${publication.price}` : "Free" }}
        </span>

        <NuxtLink :to="`/publications/${publication.id}`" class="ui-btn-primary px-4 py-2 text-xs">
          View
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
