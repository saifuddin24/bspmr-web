<script lang="ts" setup>
// Laravel validation error লাইন (আগের LaravelErrors.vue-র মতোই, শুধু স্টাইল নতুন)
defineProps({ errors: Array });
</script>

<template>
  <p v-for="err in errors" :key="String(err)" class="mt-1.5 text-sm font-medium text-red-600">
    {{ err }}
  </p>
</template>
