<script setup lang="ts">
// স্ট্যাটাস ব্যাজ: স্ক্রিনে রঙিন pill, প্রিন্টে আগের মতো সাধারণ টেক্সট
const props = defineProps<{ value?: string | null }>();

const tone = computed(() => {
  const v = String(props.value || "").toLowerCase();
  if (["approved", "active", "completed", "paid"].includes(v)) return "bg-green-100 text-green-800";
  if (v === "pending") return "bg-amber-100 text-amber-800";
  if (["rejected", "inactive"].includes(v)) return "bg-red-100 text-red-800";
  return "bg-ink-100 text-ink-700";
});
</script>

<template>
  <span
    class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize print:rounded-none print:bg-transparent print:p-0 print:font-normal print:text-black"
    :class="tone"
  >
    {{ value || "N/A" }}
  </span>
</template>
