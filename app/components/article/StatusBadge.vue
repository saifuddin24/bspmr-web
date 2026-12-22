<script setup lang="ts">
// স্ট্যাটাস ব্যাজ: আগের public-show-র একই চার স্ট্যাটাস, নতুন রঙে
defineProps<{ status: string }>();

const styles: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Published: "bg-green-50 text-green-700 ring-green-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
  Archived: "bg-ink-100 text-ink-600 ring-ink-200",
};
const icons: Record<string, string> = {
  Pending: "fa-clock",
  Published: "fa-check-circle",
  Rejected: "fa-times-circle",
  Archived: "fa-archive",
};
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset',
      styles[status] || 'bg-ink-100 text-ink-600 ring-ink-200',
    ]"
  >
    <i :class="['far text-[11px]', icons[status]]"></i>
    {{ status }}
  </span>
</template>
