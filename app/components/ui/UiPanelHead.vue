<script setup lang="ts">
// সদস্য প্যানেলের পেজ-হেডার (app layout-এর ভেতরে): ছোট breadcrumb + h1 + subtitle + (slot) actions।
// পাবলিক পেজের navy ব্যান্ড (UiPageHero) এখানে ব্যবহার হয় না।
defineProps<{
  title: string;
  subtitle?: string;
  // প্রথম আইটেম সাধারণত "Dashboard"; শেষ আইটেমে `to` না দিলে সেটা current page
  crumbs?: { label: string; to?: string }[];
}>();
</script>

<template>
  <div class="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between print:hidden">
    <div class="min-w-0">
      <nav v-if="crumbs?.length" aria-label="Breadcrumb" class="mb-2">
        <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-ink-600">
          <li v-for="(c, i) in crumbs" :key="i" class="flex items-center gap-2">
            <i v-if="i" class="far fa-chevron-right text-[9px] text-ink-300"></i>
            <NuxtLink v-if="c.to" :to="c.to" class="transition-colors hover:text-brand-600">{{ c.label }}</NuxtLink>
            <span v-else class="text-ink-900" aria-current="page">{{ c.label }}</span>
          </li>
        </ol>
      </nav>
      <h1 class="text-2xl font-extrabold leading-tight text-ink-900 sm:text-3xl">{{ title }}</h1>
      <p v-if="subtitle" class="mt-1 max-w-2xl text-sm text-ink-600">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.default" class="flex shrink-0 flex-wrap items-center gap-3">
      <slot />
    </div>
  </div>
</template>
