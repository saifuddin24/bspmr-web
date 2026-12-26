<script setup lang="ts">
// স্ট্যাটাস ব্যাজ: Pending=amber, Published/Approved=green, Rejected=red, Archived=ink
const props = defineProps<{
  status?: string | null;
}>();

const tone = computed(() => {
  switch (props.status) {
    case "Pending":
      return "bg-amber-50 text-amber-700";
    case "Published":
    case "Approved":
      return "bg-green-50 text-green-700";
    case "Rejected":
      return "bg-red-50 text-red-700";
    case "Archived":
      return "bg-ink-100 text-ink-600";
    default:
      return "bg-ink-50 text-ink-600";
  }
});
</script>

<template>
  <span :class="['inline-block rounded-full px-2.5 py-1 text-xs font-bold', tone]">{{ status || "N/A" }}</span>
</template>
