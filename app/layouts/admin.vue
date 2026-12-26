<script setup lang="ts">
// অ্যাডমিন প্যানেল: member প্যানেলের মতোই কাঠামো, কিন্তু অ্যাডমিন মেনু + teal থিম।
// থিম `<html>`-এ বসে (main.css-এর `html.theme-admin`), যাতে body-তে teleport হওয়া modal-ও একই রং পায়।
useHead({ htmlAttrs: { class: "theme-admin" } });
</script>

<template>
  <LayoutAppShell panel="admin">
    <slot />
  </LayoutAppShell>
</template>
