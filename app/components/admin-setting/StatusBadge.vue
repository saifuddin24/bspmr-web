<script setup lang="ts">
// Active/Inactive (এবং সাধারণ স্ট্যাটাস) ব্যাজ: Active/Published=green, Inactive/Archived=ink, Pending=amber, Rejected=red
const props = defineProps<{
  status?: string | null;
}>();

const tone = computed(() => {
  switch (props.status) {
    case "Active":
    case "Published":
      return "bg-green-50 text-green-700";
    case "Pending":
    case "Coming soon":
      return "bg-amber-50 text-amber-700";
    case "Rejected":
      return "bg-red-50 text-red-700";
    default:
      return "bg-ink-100 text-ink-600";
  }
});
</script>

<template>
  <span :class="['inline-block rounded-full px-2.5 py-1 text-xs font-bold', tone]">{{ status || "N/A" }}</span>
</template>
