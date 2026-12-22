<script setup lang="ts">
// খালি/এরর অবস্থা: dashed বক্স + আইকন + এক লাইনের বার্তা (AGENTS.md "Empty state")
withDefaults(
  defineProps<{
    message?: string;
    icon?: string; // Font Awesome class, যেমন "fa-inbox"
    tone?: "muted" | "error";
  }>(),
  { message: "Nothing to show yet.", icon: "fa-inbox", tone: "muted" },
);
</script>

<template>
  <div
    :class="[
      'flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-14 text-center',
      tone === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-ink-200 bg-white text-ink-500',
    ]"
  >
    <i :class="['far text-3xl', icon, tone === 'error' ? 'text-red-400' : 'text-ink-300']"></i>
    <p class="text-sm font-medium">{{ message }}</p>
    <slot />
  </div>
</template>
