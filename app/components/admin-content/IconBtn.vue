<script setup lang="ts">
// লিস্টের গোল আইকন অ্যাকশন (view/edit/delete): `to` থাকলে লিংক, না থাকলে বাটন
defineProps<{
  to?: string;
  icon: string; // যেমন "fa-eye"
  label: string; // aria-label + title
  danger?: boolean;
}>();

const base =
  "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors";
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :aria-label="label"
    :title="label"
    :class="[base, 'border-ink-200 text-ink-700 hover:border-brand-500 hover:text-brand-700']"
  >
    <i :class="['far', icon]"></i>
  </NuxtLink>
  <button
    v-else
    type="button"
    :aria-label="label"
    :title="label"
    :class="[
      base,
      danger
        ? 'border-red-200 text-red-600 hover:border-red-500 hover:bg-red-50'
        : 'border-ink-200 text-ink-700 hover:border-brand-500 hover:text-brand-700',
    ]"
  >
    <i :class="['far', icon]"></i>
  </button>
</template>
