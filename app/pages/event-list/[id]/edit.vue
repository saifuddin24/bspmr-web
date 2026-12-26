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
      title="Edit Event"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Manage Events', to: '/event-list' },
        { label: 'Edit' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <AdminEventEdit :on-success="() => router.push('/event-list')" />
  </div>
</template>
