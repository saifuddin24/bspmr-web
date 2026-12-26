<template>
  <p v-for="err in errors" :key="err" class="mt-1 text-sm text-red-600">
    {{ err }}
  </p>
</template>

<script lang="ts" setup>
defineProps({ errors: Array });
</script>
