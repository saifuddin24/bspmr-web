<script setup lang="ts">
// ইস্যুর কভার; ছবি না থাকলে placeholder আইকন (আগের journal-cover / journal-placeholder)
defineProps<{ src?: string | null; title: string; size?: "sm" | "lg" }>();
</script>

<template>
  <img
    v-if="src"
    :src="src"
    :alt="`${title} cover`"
    loading="lazy"
    :class="[
      'shrink-0 rounded-lg bg-ink-50 object-contain',
      size === 'sm' ? 'h-20 w-[60px]' : 'h-64 w-48 shadow-xl shadow-ink-900/10 sm:h-72 sm:w-56',
    ]"
  />
  <div
    v-else
    aria-label="Cover unavailable"
    :class="[
      'flex shrink-0 items-center justify-center rounded-lg bg-ink-50 text-ink-300',
      size === 'sm' ? 'h-20 w-[60px] text-lg' : 'h-64 w-48 text-3xl sm:h-72 sm:w-56',
    ]"
  >
    <i class="far fa-file-alt" aria-hidden="true"></i>
  </div>
</template>
