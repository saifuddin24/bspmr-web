<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Event Activities"
      subtitle="Your event registrations and submitted abstracts."
      :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Event Activities' }]"
    />

    <MyRegistrationList />
    <hr class="border-ink-100" />
    <MyRegistrationAbstracts />
  </div>
</template>
