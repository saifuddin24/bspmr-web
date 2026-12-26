<script setup lang="ts">
// আগের পেজে roles ছিল না; মেটা অপরিবর্তিত (শুধু layout app -> admin)
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
});

const router = useRouter();
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Duplicate Event"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Duplicate' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminEventDuplicate :on-success="() => router.push('/event-list')" />
  </div>
</template>
