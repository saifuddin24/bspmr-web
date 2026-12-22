<script setup lang="ts">
// আগের news/Item.vue-র লজিক হুবহু; শুধু কার্ড ডিজাইন নতুন
defineProps<{
  news: any;
}>();
</script>

<template>
  <NuxtLink
    :to="`/news/${news.id}`"
    class="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
  >
    <div class="aspect-[4/3] overflow-hidden bg-ink-50">
      <img
        v-if="news.images?.length"
        :src="news.images[0]"
        alt="News Image"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div v-else class="flex size-full items-center justify-center text-ink-300">
        <i class="far fa-newspaper text-4xl"></i>
      </div>
    </div>
    <!-- padding বাইরের div এ, line-clamp ভেতরের h2 এ -->
    <div class="flex grow flex-col p-5">
      <h2 class="line-clamp-2 grow text-base font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700">
        {{ news.title }}
      </h2>
      <span class="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
        Read more
        <i class="far fa-arrow-right transition-transform group-hover:translate-x-1"></i>
      </span>
    </div>
  </NuxtLink>
</template>
