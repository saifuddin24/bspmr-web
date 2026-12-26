<script setup lang="ts">
const router = useRouter();
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});
</script>

<template>
  <div class="mx-auto w-full max-w-4xl space-y-6">
    <UiPanelHead
      title="Create New Research"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Researches', to: '/my-activities/researches' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <MyResearchForm :on-success="() => router.push('/my-activities/researches')" />
  </div>
</template>
