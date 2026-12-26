<script setup lang="ts">
// আগের institute/dropdown.vue-র লজিক: active institute লিস্ট এনে SelectDropdown-এ দেখায়।
// SelectDropdown-এর `containment` ডিফল্ট `window` (SSR-এ নেই), তাই ClientOnly।
defineProps({
  modelValue: { type: Number, default: null },
  clearable: { type: Boolean, default: false },
});
const emit = defineEmits(["update:modelValue"]);
const instituteStore = useInstituteStore();

onMounted(async () => {
  await instituteStore.fetchActiveInstitutes();
});
</script>

<template>
  <ClientOnly>
    <SelectDropdown
      :modelValue="modelValue"
      @update:modelValue="(val: any) => emit('update:modelValue', val)"
      :options="instituteStore.institutes"
      label="name"
      value="id"
      placeholder="Select Institute"
      :clearable="clearable"
    />
    <template #fallback>
      <div class="min-h-[46px] rounded-xl border border-ink-200 bg-ink-50"></div>
    </template>
  </ClientOnly>
</template>
