<script setup lang="ts">
// কার্ড আগের academic/ActivitiesItem.vue-র মতোই (ছবি + শিরোনাম, /academic-activities/:id-তে লিংক)
defineProps<{
  academicActivity: any;
}>();
</script>

<template>
  <NuxtLink
    :to="`/academic-activities/${academicActivity.id}`"
    class="group ui-card-hover flex h-full flex-col overflow-hidden"
  >
    <div class="aspect-[16/10] overflow-hidden bg-ink-50">
      <img
        v-if="academicActivity.images?.length"
        :src="academicActivity.images[0]"
        alt="Academic activity image"
        class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div v-else class="flex size-full items-center justify-center text-3xl text-ink-300">
        <i class="far fa-graduation-cap"></i>
      </div>
    </div>
    <div class="flex flex-1 flex-col justify-between gap-3 p-5">
      <h2 class="line-clamp-2 text-base font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700">
        {{ academicActivity.title }}
      </h2>
      <span class="inline-flex items-center gap-2 text-sm font-bold text-brand-700">
        Read more
        <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
      </span>
    </div>
  </NuxtLink>
</template>
