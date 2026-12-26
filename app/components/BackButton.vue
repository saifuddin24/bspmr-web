<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <button @click="router.back()" class="ui-btn-outline" type="button">
    <i class="far fa-arrow-left"></i> <span class="hidden md:inline">Back</span>
  </button>
</template>
