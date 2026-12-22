<script setup lang="ts">
// সব ভেতরের পেজের উপরের navy ব্যান্ড: breadcrumb + eyebrow + h1 + subtitle + (slot) actions
defineProps<{
  title: string;
  eyebrow?: string;
  subtitle?: string;
  // "Home" নিজে থেকেই প্রথমে বসে। শেষ আইটেমে `to` না দিলে সেটা current page।
  crumbs?: { label: string; to?: string }[];
}>();
</script>

<template>
  <section class="relative overflow-hidden bg-ink-900 text-white print:hidden">
    <div class="absolute -right-24 -top-32 size-[26rem] rounded-full bg-brand-600/30 blur-3xl"></div>
    <div class="absolute -bottom-40 -left-24 size-[22rem] rounded-full bg-brand-600/15 blur-3xl"></div>
    <div
      class="absolute inset-0 opacity-[0.08]"
      style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 22px 22px"
    ></div>

    <div class="wrap relative py-12 md:py-16">
      <nav v-if="crumbs?.length" aria-label="Breadcrumb" class="mb-5">
        <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-ink-300">
          <li>
            <NuxtLink to="/" class="transition-colors hover:text-white">Home</NuxtLink>
          </li>
          <li v-for="(c, i) in crumbs" :key="i" class="flex items-center gap-2">
            <i class="far fa-chevron-right text-[9px] text-ink-400"></i>
            <NuxtLink v-if="c.to" :to="c.to" class="transition-colors hover:text-white">
              {{ c.label }}
            </NuxtLink>
            <span v-else class="text-white" aria-current="page">{{ c.label }}</span>
          </li>
        </ol>
      </nav>

      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div class="min-w-0 max-w-3xl">
          <p
            v-if="eyebrow"
            class="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-300"
          >
            <span class="h-px w-6 bg-brand-300"></span>
            {{ eyebrow }}
          </p>
          <h1 class="text-3xl font-extrabold leading-tight text-white sm:text-4xl xl:text-5xl">
            {{ title }}
          </h1>
          <p v-if="subtitle" class="mt-4 max-w-2xl text-base leading-relaxed text-ink-200 md:text-lg">
            {{ subtitle }}
          </p>
        </div>
        <div v-if="$slots.default" class="flex shrink-0 flex-wrap items-center gap-3">
          <slot />
        </div>
      </div>
    </div>
  </section>
</template>
