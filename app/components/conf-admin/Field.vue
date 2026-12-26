<script setup lang="ts">
// ফর্মের এক ফিল্ড: label + input slot + hint + validation error
defineProps<{ label: string; errors?: string[]; hint?: string; required?: boolean }>();
</script>

<template>
  <div class="min-w-0">
    <label class="ui-label">
      {{ label }} <span v-if="required" class="text-red-600">*</span>
    </label>
    <slot />
    <p v-if="hint" class="mt-1 text-xs text-ink-500">{{ hint }}</p>
    <LaravelErrors :errors="errors" />
  </div>
</template>
