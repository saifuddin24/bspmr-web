<script setup lang="ts">
defineProps<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  linkLabel?: string;
  linkTo?: string;
  center?: boolean;
  dark?: boolean;
}>();
</script>

<template>
  <div
    :class="[
      'mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
      center ? 'items-center text-center md:flex-col md:items-center md:justify-center' : '',
    ]"
  >
    <div :class="center ? 'mx-auto max-w-2xl' : 'min-w-0 max-w-2xl flex-1'">
      <p
        v-if="eyebrow"
        :class="[
          'mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]',
          dark ? 'text-brand-300' : 'text-brand-600',
        ]"
      >
        <span :class="['h-px w-6', dark ? 'bg-brand-300' : 'bg-brand-600']"></span>
        {{ eyebrow }}
      </p>
      <h2
        :class="[
          'text-3xl font-extrabold tracking-tight md:text-4xl',
          dark ? 'text-white' : 'text-ink-950',
        ]"
      >
        {{ title }}
      </h2>
      <p
        v-if="subtitle"
        :class="['mt-3 text-base leading-relaxed', dark ? 'text-ink-200' : 'text-ink-600']"
      >
        {{ subtitle }}
      </p>
    </div>
    <NuxtLink
      v-if="linkTo && linkLabel"
      :to="linkTo"
      :class="[
        'group inline-flex shrink-0 items-center gap-2 text-sm font-semibold',
        dark ? 'text-white' : 'text-brand-700',
      ]"
    >
      {{ linkLabel }}
      <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
    </NuxtLink>
  </div>
</template>
